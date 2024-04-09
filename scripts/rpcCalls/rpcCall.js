const axios = require("axios");
const { rpcCalls } = require('./rpcMethods');

require('dotenv').config()

const url = process.env.BASE_RPC;
//@DEV: this module makes a rpc call using the alchemy endpoint
// this module is a reusable function wish gets call body of the rpcCalls object from rpcMethod.js
// wish you mass the method as a string for example rpcCall('getBlockByNumber');

async function rpcCall(method){

  try {
    let call =  {
      "id": 1,
      "jsonrpc": "2.0",
      "method": `eth_${method}`,
      headers: {
        "Content-Type": "application/json",
    }}

    if (rpcCalls[`${method}`]){

      let response = await axios.post(url, rpcCalls[`${method}`])
      return response;

    }

    console.log('wrong method')

  } catch (e) {
    console.log(e);
  }
}

module.exports = { rpcCall }