//const { rpcCall } = require('./rpcCall');
const { getTxByHash } = require('./scripts/rpcCalls/getTxByHash');
const { logEvents } = require('./scripts/Logs/logEvents');
const { getBlockNumber } = require('./scripts/rpcCalls/getBlockNumber')

//@ This is the main module of this bot
// the first step is to scan new blocks for transaction to the uniswapv2Router
// ones a transaction is spotted ill log it for me
async function main(){

    let number = await getBlockNumber();
    console.log(number);
    let tx = await getTxByHash('0xf979b21000316b217edc6cb9400e4ac21d6216f95c125c36429e7dca85125f4f');
    logEvents(tx)

}
main().catch((e) => {
    console.log(e);
})