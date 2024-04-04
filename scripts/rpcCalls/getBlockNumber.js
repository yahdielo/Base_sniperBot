const { rpcCall } = require('./rpcCall');

async function getBlockNumber(){

    let blockNumber = await rpcCall('getBlockNumber');
    console.log(blockNumber.data.result)

}
module.exports = { getBlockNumber }