
const axios = require("axios");
const { dataDecoder } = require('./decodeData');
const { logs } = require('./Logs');
const { defiContracts } = require('./vars');
require('dotenv').config()

let input = '0xe8e337000000000000000000000000004c674b318b27c4061fc94660922f504a4db6ae79000000000000000000000000e3086852a4b125803c815a158249ae468a3254ca000000000000000000000000000000000000000000000000000000651f8eea0c0000000000000000000000000000000000000000000000001b4038309674155b000000000000000000000000000000000000000000000000000000651f8eea0c0000000000000000000000000000000000000000000000001b4038309674155b00000000000000000000000049f2f071b1ac90ed1db1426ea01ca4c145c45d480000000000000000000000000000000000000000000000000000000066075cb3'
const tx = {
  'addL' : '0xfe3d1abc9d424c1d07906d6be2013a81415909d5b37ce07dee0347690b9ac45b',
  'swap' : '0xd187f6488a469c3f5a21305baa2d78491f586d47a9a5357ebec0f8a17cd9e202'
}
async function  makeCall() {
  const url = process.env.BASE_RPC;


  const payload = {
    jsonrpc: '2.0',
    id: 1,
    method: 'eth_getTransactionByHash',
    params: [tx.addL]
  };

  axios.post(url, payload)
    .then(response => {
        //the call data in in the response.data.input
        //receiver response.data.result.r
        //sender resposne.data.result.s
        //value send response.data.result.value
      let txObj = response.data.result;
      logs(txObj);
      
    })
    .catch(error => {
      console.error(error);
    });
}
makeCall();