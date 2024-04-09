const { rpcCall } = require('./rpcCall');
const { rpcCalls } = require('./rpcMethods');

let exampleBlock = '0x450bc97c43a421dc7fd391b9385981a09b3e4efa8b1aa5aacc26a06a3e8f878e';

let blockHash = '0x49f2f071b1ac90ed1db1426ea01ca4c145c45d48';


function search(txs){

    for ( let i = 0; i < txs.length; i++){
        if (txs[i].from == myWallet){
            console.log('found it!!!\n', txs[i])
        }
    }
}
//@TESTING: in this block i should be able to  find the transaction when i created pool mfers/ozpc
async function GetBlockByHash(blockHash){

    try {
    
        rpcCalls.getBlockByHash.params = [`${blockHash}`, true]; //dynamically add the params list

        let block = await rpcCall('getBlockByHash');
        //return block;
        // in block.data.result we find all the block info, hash, number, and transactions

        let txs = block.data.result.transactions;

        console.log(txs.length);
        for ( let i = 0; i < txs.length; i++){
            if (txs[i].from == myWallet){
                console.log('found it!!!\n', txs[i])
            }
        }
        
    } catch(e){ 

        console.log(e);
    }
}

module.exports = { GetBlockByHash }