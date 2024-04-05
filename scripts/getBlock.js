const { getBlockNumber } = require('./rpcCalls/getBlockNumber');
const { rpcCall } = require('./rpcCalls/rpcCall');
const { rpcCalls } = require('./rpcCalls/rpcMethods');

require('dotenv').config();

//@This module get the block by number
async function getBlockTxs(){
    let blockNumber = await getBlockNumber(); // will return the number of the most recent block
    
    rpcCalls.getBlockByNumber.params = [`${blockNumber}`, true]; //dynamically add the params list

    let block = await rpcCall('getBlockByNumber')
    console.log(block.data)
}
getBlockTxs();