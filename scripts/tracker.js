const { logs } = require('./Logs');
const { defiContracts } = require('./vars');
require('dotenv').config()

// alchemy-token-api/alchemy-web3-script.js
const { createAlchemyWeb3 } = require("@alch/alchemy-web3");

const wallet = '0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48';
// Initialize an alchemy-web3 instance:
const web3 = createAlchemyWeb3(process.env.BASE_RPC);

async function track(){
    // The wallet address / token we want to query for:
const balances = await web3.alchemy.getTokenBalances(wallet,['0x91337a62FaE969e2BcaDeb5B86E6874EbC117286'])

console.log(balances);
}

track();