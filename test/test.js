const { OP } = require('../scripts/rpcCall')
require('dotenv').config()

const rpc = new OP(process.env.BASE_RPC)
const test = async () => {

    let tx = await rpc.getTxByHash('0x6f707712810a12a251c87d6e03a08dd3488e4009671cea7d7d73261885832f86')
    console.log(tx)
}
