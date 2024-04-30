
const { logEvents } = require('../scripts/Logs/logEvents');
const { sleep } = require('../scripts/sleep');
const { OP } = require('../scripts/rpcCall');
const { defi } = require('../scripts/vars');

require('dotenv').config();

const provider = process.env.BASE_RPC;
const rpc = new OP(provider);
//@ This is the main module of this bot
// the first step is to scan new blocks for transaction to the uniswapv2Router
// ones a transaction is spotted ill log it for me
async function main(){
    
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

                    //to protect ourself from bad actions like liquidity salmonela we investigate the deplloyer assuming is the person adding the LQ
                    // get Transaction history from the LP provider and inspect for badActions 
                    let txList = await rpc.getWalletTxHistory(blockTxs[i].from)
                    let isBadActor = await rpc.badActor(txList)//check the rpccalls class to examine the code of this methods

                    //console.log the token with the bad actory red flag
                    if (isBadActor == true){
                        console.log('*******BAD ACTOR********\n',blockTxs[i].from)
                    }
                    else {
                        /** in here we gonna add all the logic of buying the token */
                    }
                }
                else{
                    await logEvents(blockTxs[i]);
                }
            }
        }
        //console.log(blockTxs.to);
        await sleep(2000);
    }

    //logEvents(tx);
}

main().catch((e) => {
    console.log(e);
})