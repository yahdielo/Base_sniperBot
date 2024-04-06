const { rpcCall } = require('./rpcCall');
const { rpcCalls } = require('./rpcMethods');

let exampleBlock = '0x450bc97c43a421dc7fd391b9385981a09b3e4efa8b1aa5aacc26a06a3e8f878e';

async function GetBlockByHash(){

    try {
        rpcCalls.getBlockByHash.params = [`${exampleBlock}`, false]; //dynamically add the params list
        console.log('call object',rpcCalls.getBlockByHash);

        let block = await rpcCall('getBlockByHash');
        console.log(block.data.result);
        // in block.data.result we find all the block info, hash, number, and transactions

        //let txs = block.data.result.transactions;

    } catch(e){

        console.log(e);
    }
}
GetBlockByHash();