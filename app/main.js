
const { logEvents } = require('../scripts/Logs/logEvents');
const { sleep } = require('../scripts/sleep');
const { tokenInfo } = require('../scripts/tokenInfo');
const { badActor } = require('../scripts/security/badActor')

const { buyTokenWithEthV2 } = require('../scripts/swap/swapv2')
const { simulateBundle } = require('../scripts/simulate/simulateTx')

const { loadTo_db } = require('../scripts/storage/saveToDB')

const { OP } = require('../scripts/rpcCall');
const { defi } = require('../scripts/vars');


require('dotenv').config();

const provider = process.env.BASE_RPC;
const rpc = new OP(provider);
//@ This is the main module of this bot
// the first step is to scan new blocks for transaction to the uniswapv2Router
// ones a transaction is spotted ill log it for me
async function main(){
    console.log('Scanning for new Tokens....!!')
    
    while(true){
        //list of all transaction in the block
        let blockTxs = await rpc.getBlockTxs();
    
        //loop inside all transaction to find the ones directed to uniswapV2
        for ( let i = 0; i < blockTxs.length; i++){

            //if a transaction to key matchs uniswapRouter02 will check the function is calling
            if('uniswapV2Router02' == defi['' + blockTxs[i].to]){

                //get the name of the function sender calling by slicing the first 9 bytes of the call data
                let selector = blockTxs[i].input.slice(0,10)
    
                //if the function selector matchs addLiquidityETH probaly a new pool is being created
                if('addLiquidityETH' == defi.selectors['' + selector]){

                    //get token address from call data
                    let Address =  blockTxs[i].input.slice(34, 74);
                    let tokenAddress = '0x'+Address

                    /** security checks*/
                    let isVerify = await tokenInfo(tokenAddress)// retusn false if contract is no verify
                    //let badActs = await badActor(blockTxs[i].from)

                    if(isVerify == false){
                        console.log('*************BAD ACTOR************')

                    } 
                    else {

                        await logEvents(blockTxs[i]);

                        //simulate then buy approve sell bundle
                        let simulations = simulateBundle(tokenAddress)

                        if(simulations){//if simulation is succesfull, we buy
                            let buyObj = await buyTokenWithEthV2(tokenAddress)

                            if (buyObj){

                                let s = await loadTo_db(buyObj)   

                                if(s['status'] == 200){
                                    console.log('transaction was save to DB')   
                                }

                             }
                        }
                    }
                }
               }
            }
            await sleep(2000);
        }
    }

    //logEvents(tx);

main().catch((e) => {
    console.log(e);
})