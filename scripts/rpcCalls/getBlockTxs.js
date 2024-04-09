const { getBlockNumber } = require('./getBlockNumber');
const { rpcCall } = require('./rpcCall');
const { rpcCalls } = require('./rpcMethods');


//@This module get the block by number
async function getBlockTxs(){
    try{

        let blockNumber = await getBlockNumber(); // will return the number of the most recent block

        rpcCalls.getBlockByNumber.params = [`${blockNumber}`, true]; //dynamically add the params list

        let block = await rpcCall('getBlockByNumber')
        // in block.data.result we find all the block info, hash, number, and transactions

        let txs = block.data.result.transactions;
        return txs; //restuns the list of transactions in the block

    } catch(e){
        console.log(e);
    }
}
module.exports = { getBlockTxs }