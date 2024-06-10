const { ethers } = require('ethers')
const { OP } = require('../scripts/rpcCall')
require('dotenv').config()

const rpc = new OP(process.env.BASE_RPC)
const test = async () => {

    
    
}

test().catch((e)=>{console.log(e)})