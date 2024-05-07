const { OP } = require('../scripts/rpcCall');
const ethers = require('ethers')
require('dotenv').config();
const { badActor } = require('../scripts/badActor')

const provider = process.env.BASE_RPC;
const rpc = new OP(provider);


//@TODO: get the contractfactory abi to get reserve for each pair and get current price
//loop it to call it every 2 seconds, if a profit target is met, sell
async function dectective(){
   
    console.log(ethers.formatUnits('0x000000000000000000000000000000000000000000000000000000000034fcc5'))
}

dectective();