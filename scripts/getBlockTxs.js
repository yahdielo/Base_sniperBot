const { getBlockNumber } = require('./rpcCalls/getBlockNumber');
const { rpcCall } = require('./rpcCalls/rpcCall');
const { rpcMethods, rpcCalls } = require('./rpcCalls/rpcMethods');

require('dotenv').config();

//@NOTE: because the alchemy rpcMethods dont have a direct getBlock method i use this work around
// i call for the latest blockNumber, add the block number to the rapameters of getBlockTxCount
// to get block transaction count and then call get block transaction by index
async function getBlockTxs(){
    let blockNumber = await getBlockNumber(); // will return the number of the most recent block

    rpcCalls.getBlockTxCount.params = blockNumber;

    let response = await rpcCall('getBlockTxCount');
    let txCount = response.data.result; //a hex number of the transaction count
    console.log(parseInt(blockNumber))
    console.log(parseInt(txCount));
}
getBlockTxs();