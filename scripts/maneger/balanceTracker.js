const axios = require("axios");
const { bLog } = require('../Logs/balanceLog');
const { getAbi } = require('../getABI');
const { defi } = require('../vars');
const { logEvents } = require('../Logs/logEvents')
const { setMaxIdleHTTPParsers } = require("http");
require('dotenv').config()

const wallet = '0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48';

let tx = '0xfe3d1abc9d424c1d07906d6be2013a81415909d5b37ce07dee0347690b9ac45b'
let getTokens = {//get all tokens own by wallet
    jsonrpc: "2.0",
    method: "eth_getTransactionByHash",
    headers: {
      "Content-Type": "application/json",
    },
    params: [],//pass transaction hash
    id: 42,
}

let myTokens = {}
//@TODO: automatically downloadtoken abi to get token ticker
//@find token pool weth/token and ask for the liquidity to track token prices
async function bTracker(){

  const url = process.env.BASE_RPC;

  axios.post(url, getTokens)
  .then(response => {

    let result = response.data['result'];
    // object keys contractAddress and tokenBalance
    //let balance = result.tokenBalances;

    console.log(response.data.input)
  

   
  })
  .catch(error => {
    console.error(error);
  });
}

bTracker();