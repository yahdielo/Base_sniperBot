const { ethers } = require('ethers')
const { OP } = require('../scripts/rpcCall')
const { DB } = require('../scripts/storage/storage')
require('dotenv').config()

const rpc = new OP(process.env.BASE_RPC)
const db = new DB()

const test = async () => {

    let tx = await db.status(95)

    console.log(tx)

}
//test()