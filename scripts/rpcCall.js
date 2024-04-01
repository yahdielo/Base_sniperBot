
const axios = require("axios");
const { dataDecoder } = require('./decodeData');
const { logs } = require('./Logs');
const { defiContracts } = require('./vars');
require('dotenv').config()

//this calls are using axios

const tx = {
  'addL' : '0xfe3d1abc9d424c1d07906d6be2013a81415909d5b37ce07dee0347690b9ac45b',
  'swap' : '0xd187f6488a469c3f5a21305baa2d78491f586d47a9a5357ebec0f8a17cd9e202'
}
async function  makeCall() {
  const url = process.env.BASE_RPC;

let calls = {
  getPendingTx : {
    jsonrpc: '2.0',
    id: 1,
    method: 'eth_newPendingTransactionFilter'
  },
  getTokens : {//get all tokens own by wallet
    jsonrpc: "2.0",
    method: "alchemy_getTokenBalances",
    headers: {
      "Content-Type": "application/json",
    },
    params: ['0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48'],
    id: 42,
  }

}
  axios.post(url, calls.getTokens)
    .then(response => {

      let tokens = response.data['result'];
      console.log(tokens);
      //let txObj = response.data.result;
      //logs(txObj);
      
    })
    .catch(error => {
      console.error(error);
    });
}
makeCall();