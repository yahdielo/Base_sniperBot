const { OP } = require('../rpcCall');
const { getABI } = require('../getABI');
const { defi } = require('../vars');
const { get } = require('http');
const { sleep } = require('../sleep');
require('dotenv').config();

const provider = process.env.BASE_RPC;
const rpc = new OP(provider);

async function getTokens(){

    const wallet = '0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48';
   
    try {
        //get list of tokens owned by my wallet
        const tokens = await rpc.getTokens(wallet);//this method returns a list of tokens owned
        console.log(tokens);

    } catch(e) {
        console.log(e);
    }

    await sleep(2000);
    
}

getTokens();