
const { logEvents } = require('./scripts/Logs/logEvents');
const { sleep } = require('./scripts/sleep');
const { OP } = require('./scripts/rpcCall');
const { defi } = require('./scripts/vars');

require('dotenv').config();

const provider = process.env.BASE_RPC;
const rpc = new OP(provider);
//@ This is the main module of this bot
// the first step is to scan new blocks for transaction to the uniswapv2Router
// ones a transaction is spotted ill log it for me
async function main(){
    
    while(true){
        //list of transaction in the block
        let blockTxs = await rpc.getBlockTxs();
    
        for ( let i = 0; i < blockTxs.length; i++){

            if('uniswapV2Router02' == defi['' + blockTxs[i].to]){

                let selector = blockTxs[i].input.slice(0,10)
    
                if('addLiquidityETH' == defi.selectors['' + selector]){

                    /** get Transaction history from the LP provider and inspect for badActions */
                    let txList = await rpc.getWalletTxHistory(blockTxs[i].from)
                    let isBadActor = await rpc.badActor(txList)

                    //console.log the token with the bad actory red flag
                    if (isBadActor == true){
                        console.log('*******BAD ACTOR********')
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