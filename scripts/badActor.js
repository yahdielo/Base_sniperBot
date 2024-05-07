const { deepStrictEqual } = require('assert')
const { OP } = require('./rpcCall')
require('dotenv').config()

const rpc = new OP(process.env.BASE_RPC)

const acts = { //this covers addL with eth, and remove with permit and remove with out permit
    '0xded9382a' : 'removeL',
    '0xf305d719' : 'addL',
    '0x02751cec' : 'removeL',
    '0xbaa2abde' : 'removeL'
} //need to ad more variants


async function badActor(deployerAddress){ 
    /**this function takes a list of transaction Objects from the liquidity adder */

    let badActions = 0

    let deployerTxHistory = await rpc.getWalletTxHistory(deployerAddress)


    /** example address : 0x68b7C4073BD3C8FbD95888791BC10279d97d94a7 
     * this address send eth to wallet, deploys tokens, then addL removeL
     * so deployer wallet will have more than 7 transactions
    */
    if (deployerTxHistory.length > 7){
        
        //iterate in the list and get transaction by hash, and check the selectors
        for ( let i = 0; i < deployerTxHistory.length; i++){

            let tx = await rpc.getTxByHash(deployerTxHistory[i].hash) //get the transaction obj fro the rpc
            let selector = tx.input.slice(0,10) //slice the first 8 bytes of the input / call data
            
            //check if the selector match addL or removeL selector from uniV2Factory
            if('removeL' == acts[''+selector] || 'addL' == acts[''+selector]){
                
                badActions++;

                if(badActions == 2){
                    return true //true means is bad actor
                }
            }

        }
    } else {
        /** pass the address of the sender of the first eth transaction */

        let bad = await deeper(deployerTxHistory[0].from)
        return bad
    }
}

async function deeper(senderAddress){
    /** this address i have to study, has a wallet that transfers to other wallets and performs de salmonela
     * study this bad actors: 
     * 0x4CEa5DA07f91B0Eec679CB68870F943c2f58C6e2
     * 0x45C45053e145d46Ac0A067fE021b6ADa11D00955
     * this addresses go 1 layer deeper 
     */

    //assuming this addres has many transaction cheking 10 is good to see the LQ salmonela pattern
    let count = 15
    let badActions = 0

    //get the transaction history of the first sender to deployer wallet
    let senderHistory = await rpc.getWalletTxHistory(senderAddress)

    /** CASE1
     * the wallet that send the eth to the deployer has no transaction 0 
     * meaning it comes from a self destruc smart contract
     * if transaction index 0 is not eth is bad actor
     */

    if( senderHistory.length == 0 || 'ETH' != senderHistory[0].asset){ 
        return true //bad actor
    }
    /**CASE2
     * for the ones that from wallet 0 send eth to new wallet
     * then performs bad actions: creat token addL and removeL
     * example address :0x4CEa5DA07f91B0Eec679CB68870F943c2f58C6e2
     * wallet send eth to new addres then perfomrs bad actions and get eth back
     */

    //all the logic inside here is the same process as above
    for ( let i = 0; i < senderHistory.length; i++){

        let fromHistory = await rpc.getWalletTxHistory(senderHistory[i].from)

        for(let j = 0; j < fromHistory.length; j++){
        
            let tx = await rpc.getTxByHash(fromHistory[j].hash)
            let selector = tx.input.slice(0,10) 

            if('removeL' == acts[''+selector] || 'addL' == acts[''+selector]){

                badActions++;

                if(badActions == 2){
                    return true //true means is bad actor
                }
            }
            if(10 == j){//check 15 txs
                break
            }
        }

        if( i == 5){//check 15 txs
            return false
        }
    }
    return false //not bad actor
}

module.exports = { badActor }

        