const axios = require("axios");
const { defi } = require('./vars');


class OP {

    //Body of rpc request with axios
    methodNames = [];
    rpcMethod = {
        "id": 1,
        "jsonrpc": "2.0",
        "method": `${this.methodNames}`,
        headers: {
          "Content-Type": "application/json",
      }
    }

    constructor(endPoint){// rpovider endpoint 

        this.endPoint = endPoint;//example: https://base-mainnet.g.alchemy.com/v2/{apikey}
    }

    async call(_method){

        this.rpcMethod.method = _method;

        if(_method[1]){
            this.rpcMethod.method = _method[0];
            this.rpcMethod.params = _method[1];
        }
        else{
            this.rpcMethod.method =_method[0];
        }

        let response = await axios.post(this.endPoint, this.rpcMethod);
        return response
    }

    async getBlockNumber(){  
        //get the most recent block Number in hex
        let r = await this.call(["eth_blockNumber"]);
        return r.data.result;
    }

    async getBlockByNumber(number){  
        //get the most recent block Number in hex
        let r = await this.call(["eth_getBlockByNumber", [number, true]]);
        return r.data.result; //retuns the block
    }
    async getBlockByHash(blockHash){  
        //get the most recent block Number in hex
        let r = await this.call(["eth_getBlockByHash", [blockHash, true]]);
        return r.data.result; //retuns the block
    }

    async getBlockTxs(){ //this will return the recent block transactions
        //by calling this method striagh you get the transaction of the most recnt block
        let number = await this.getBlockNumber();
        let block = await this.getBlockByNumber(number);

        return block.transactions;//list of transactions of the most rescent block
    }

   
    async getTxByHash(txHash){// returns a transaction by passing the hash as agument
        let r = await this.call(["eth_getTransactionByHash", [txHash]]);
        return r.data.result; //returns transaction object
    }
    
    async getTokens(walletAddress){// get all ERC own by wallet
        let r = await this.call(["alchemy_getTokenBalances", [walletAddress]]);
    
        let tokens = r.data.result.tokenBalances;
        let list = [];

        for(let i = 0; i < tokens.length; i++){
            if(parseInt(tokens[i].tokenBalance) != 0){
                list.push(tokens[i])
            }
        }
        return list; //returns list of tokens
    }
    async  getTokenBalance(tokenAddress){
        /**
         * This module will return the balance of the token
         * for the sell swap
         */
        const wallet = '0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48';
    
        //get list of tokens owned by my wallet
        const tokens = await this.getTokens(wallet);//this method returns a list of tokens owned
        
        for(let i = 0; i < tokens.length; i++){
    
            if(tokenAddress == tokens[i].contractAddress){
               
                //return the amount of the token needs to be formated on the caller function
                return tokens[i].tokenBalance
            }
        }
        console.log('not found')
        return
    }

    async getWalletTxHistory(address){
        /** get all ERC20 and ETH external tranfer of a wallet and  */

        let r = await this.call(["alchemy_getAssetTransfers", [{'fromBlock': '0x0', 
                                    'toAddress': address, 
                                    category: ["external", "erc20"]}]]);
        return r.data.result.transfers //returns a list of all the txsObjects
    }

    async badActor(txObjList){ 
        /**this function takes a list of transaction Objects from the liquidity adder */

        let acts = { //this covers addL with eth, and remove with permit and remove with out permit
                     '0xded9382a' : 'removeL',
                     '0xf305d719' : 'addL',
                     '0x02751cec' : 'removeL',
                     '0xbaa2abde' : 'removeL'
                    } //need to ad more variants

        let badActions = 0

        //if list is bigger than 5 txs then look for add and remove patter
        if (txObjList.length > 3){
            
            //iterate in the list and get transaction by hash, and check the selectors
            for ( let i = 0; i < txObjList.length; i++){

                let tx = await this.getTxByHash(txObjList[i].hash) //get the transaction obj fro the rpc
                let selector = tx.input.slice(0,10) //slice the first 8 bytes of the input / call data
               
                //check if the selector match addL or removeL selector from uniV2Factory
                if('removeL' == acts[''+selector] || 'addL' == acts[''+selector]){
                    
                    badActions++;

                    if(badActions == 2){
                        return true //true means is bad actor
                    }
                }

            }
        }else {
            /** this address i have to study, has a wallet that transfers to other wallets and performs de salmonela
             * study this bad actors: 
             * 0x4CEa5DA07f91B0Eec679CB68870F943c2f58C6e2
             * 0x45C45053e145d46Ac0A067fE021b6ADa11D00955
             * this addresses go 1 layer deeper 
             * 
             * @DEV:
             * if the transaction history of the onw adding the lQ is less than 3
             * is probably a new wallet, so we dive in in to the sender of that first eth transaction
             * with is use to pay for the rc20 token deployment and so on
             * @noteice
             * CASE 1: some times the sender of that firt eth has no transaction means this accaunt/
             * was loaded from ahgost smart contract, wish is automatically sketchy, so bad actor
             * BAD actor : 0x6400D3C66c4deD62E5b8B0EF35DCD697F2153132
             * that assress created a erc20 and the transaction 0 the firt external transaction the sender
             * is a ghost , so it has no external transaction with it loads the eth,
             */
            let historyList = await this.getWalletTxHistory(txObjList[0].from)

            if( historyList.length == 0 || 'ETH' != historyList[0].asset){ //CASE 1
                return true //bad actor
            }

            //assuming this addres has many transaction cheking 10 is good to see the LQ salmonela pattern
            let count = 10

            //all the logic inside here is the same process as above
            for ( let i = 0; i < historyList.length; i++){

                let tx = await this.getTxByHash(historyList[i].hash)
                let selector = tx.input.slice(0,10) 

                if('removeL' == acts[''+selector] || 'addL' == acts[''+selector]){

                    badActions++;

                    if(badActions == 2){
                        return true //true means is bad actor
                    }
                }
                // not necesarally the case
                //some wallet are just use to transfer between bad actors WALLET
                if ( i == count){
                    return false
                }
            }
            return false //not bad actor
        }
        /** txs count less than 3 investigate sender of first  eth transaction for the liquidity salmonela pattern */
        return false
        
    }

    toHex(number){//convert in to hex

        return number.toString(16);
    }
}

module.exports = { OP }