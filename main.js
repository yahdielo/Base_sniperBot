
const { logEvents } = require('./scripts/Logs/logEvents');
const { OP } = require('./scripts/rpcCalls/rpcCall');
const { getABI } = require('./scripts/rpcCalls/getABI');
const { defi } = require('./scripts/vars');

require('dotenv').config();

//@ This is the main module of this bot
// the first step is to scan new blocks for transaction to the uniswapv2Router
// ones a transaction is spotted ill log it for me
async function main(){

    const provider = process.env.BASE_RPC;
    const rpc = new OP(provider);
    
    while(true){
        //list of transaction in the block
        let blockTxs = await rpc.getBlockTxs();

        console.log(parseInt(blockTxs[0].blockNumber));
        for ( let i = 0; i < blockTxs.length; i++){

            if('uniswapV2Router02' == defi['' + blockTxs[i].to]){

                await logEvents(blockTxs[i]);
            }
        }

        //console.log(blockTxs.to);
        await sleep(2000);
    }

    //logEvents(tx);

}
const sleep = (delay) => new Promise((resolve) => setTimeout(resolve, delay));

main().catch((e) => {
    console.log(e);
})