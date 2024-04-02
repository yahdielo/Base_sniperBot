const axios = require("axios");
const { bLog } = require('./Logs/balanceLog');
const { getAbi } = require('./getABI');
const { defi } = require('./vars');
require('dotenv').config()

const wallet = '0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48';

let getTokens = {//get all tokens own by wallet
    jsonrpc: "2.0",
    method: "alchemy_getTokenBalances",
    headers: {
      "Content-Type": "application/json",
    },
    params: [`${wallet}`],
    id: 42,
}

//@TODO: automatically downloadtoken abi to get token ticker
//@find token pool weth/token and ask for the liquidity to track token prices
async function bTracker(){

  const url = process.env.BASE_RPC;

  axios.post(url, getTokens)
  .then(response => {

    let result = response.data['result'];
    console.log(result)
    // content of the object  contractAddress and tokenBalance
    let balance = result.tokenBalances;

    // Remove tokens with zero balance
    for(let i = 0; i < balance.length; i++){

      if(parseInt(balance[i].tokenBalance) != 0){

        let ticker = await getAbi(balance[i].contractAddress);
        console.log(ticker);
        bLog(balance[i].tokenBalance);
      }
    }
    //let txObj = response.data.result;
    //logs(txObj);
    
  })
  .catch(error => {
    console.error(error);
  });
}

bTracker();