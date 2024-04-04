const { builtinModules } = require("module")

let rpcCalls = {//get all tokens own by wallet
    blockNumber : {
      "id": 1,
      "jsonrpc": "2.0",
      "method": "eth_blockNumber",
      headers: {
        "Content-Type": "application/json",
      }
    },
    getCount : {
      "id": 1,
      "jsonrpc": "2.0",
      "method": "eth_getTransactionCount",
      headers: {
        "Content-Type": "application/json",
      },
      params : ['latest']//pass block number
    },
    blockTxs : {
      "id": 1,
      "jsonrpc": "2.0",
      "method": "eth_getTransactionByBlockNumberAndIndex",
      params : [],//pass block number
      headers: {
        "Content-Type": "application/json",
      },
    },
    getTxByhash : {//get all tokens own by wallet
      jsonrpc: "2.0",
      method: "eth_getTransactionByHash",
      headers: {
        "Content-Type": "application/json",
    },
    params: [],//pass transaction hash when calling this method
    id: 42,
    }
  } 

module.exports = { rpcCalls }