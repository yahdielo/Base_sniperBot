const { builtinModules } = require("module")

let rpcCalls = {//get all tokens own by wallet
    getBlockNumber : {
        "id": 1,
        "jsonrpc": "2.0",
        "method": "eth_blockNumber",
        headers: {
          "Content-Type": "application/json",
      }
    },
    getBlockTxCount : {
      "id": 1,
        "jsonrpc": "2.0",
        "method": "eth_getBlockTransactionCountByNumber",
        headers: {
          "Content-Type": "application/json",
        },
        params : []//pass block number
    },
    getBlockByNumber : {
      "id": 1,
        "jsonrpc": "2.0",
        "method": "eth_getBlockByNumber",
        headers: {
          "Content-Type": "application/json",
        }, // the param jey value is added on the function call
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
    },
    getTokens : {//get all tokens own by wallet
        jsonrpc: "2.0",
        method: "alchemy_getTokenBalances",
        headers: {
          "Content-Type": "application/json",
        },
        params: ['0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48'],
        id: 42,
    },
  }

module.exports = { rpcCalls }