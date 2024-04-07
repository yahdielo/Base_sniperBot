const { rpcCall } = require('./rpcCall');
const { rpcCalls } = require('./rpcMethods');

async function getTxByHash(txHash){

    //load the get Transaction by hash request and add the txhash param
    rpcCalls.getTxByHash.params = [`${txHash}`];

    let result = await rpcCall('getTxByHash');
    return result.data.result;
}
module.exports = { getTxByHash };