
const axios = require("axios");
const { dataDecoder } = require('./decodeData');
const { defiVerse } = require('./vars');
require('dotenv').config()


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
      console.log(response.data.result)
    if(defiVerse['' + response.data.result.to]){
      console.log('\n=================================\n');
      dataDecoder(defiVerse['' + response.data.result.to], response.data.result.input);
    }
    else{
      console.log('contract not exist');
    }
  })
  .catch(error => {
    console.error(error);
  });
}
makeCall();