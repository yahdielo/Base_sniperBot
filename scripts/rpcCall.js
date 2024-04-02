
const axios = require("axios");
const { Network, Alchemy } = require('alchemy-sdk');
const { dataDecoder } = require('./decodeData');
const { rpcCalls } = require('./rpcMethods');
const { logEvents } = require('./Logs/logEvents');
const { defi } = require('./vars');

require('dotenv').config()

const url = process.env.BASE_RPC;
//this calls are using axios
const tx = {
  'addL' : '0xfe3d1abc9d424c1d07906d6be2013a81415909d5b37ce07dee0347690b9ac45b',
  'swap' : '0xd187f6488a469c3f5a21305baa2d78491f586d47a9a5357ebec0f8a17cd9e202'
}

async function getBlockNumber(){

  axios.post(url, rpcCalls.blockNumber)
  .then(response => {
  console.log(response.data.result);
    
  })
  .catch(error => {
    console.error(error);
  });
}

let aBlockNumber = '0xc0f6c6';
async function getBlockTxCount(){
  getBlockNumber();

  axios.post(url, rpcCalls.getCount)
  .then(response => {

  console.log(response);
    
  })
  .catch(error => {
    console.error(error);
  });
}
getBlockTxCount();
//fetch(process.env.BASE_RPC, options)

 // .then(response => console.log(response))
  //.catch(err => console.error(err));