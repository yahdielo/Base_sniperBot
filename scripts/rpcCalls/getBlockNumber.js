const { rpcCall } = require('./rpcCall');

async function getBlockNumber(){ //will return number of the most recent block

    let blockNumber = await rpcCall('getBlockNumber');
    return blockNumber.data.result; //returns block number as hex
}
//getBlockNumber();
module.exports = { getBlockNumber }