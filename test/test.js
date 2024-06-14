/**
 * const { ethers } = require('ethers')
const { OP } = require('../scripts/rpcCall')
const { DB } = require('../scripts/storage/storage')
const { BUILDER} = require('../scripts/swap/simulate/buildCallData')
require('dotenv').config()

const rpc = new OP(process.env.BASE_RPC)
const db = new DB(process.env.DB_END_POINT)

obj = {'address': '0xa62ec55f846ae05a7f9fba6be31393ce7750aab1', 'buyPrice': '0.000000000012040074', 'lote': 1e-05, 'pool_address': '0xB82F01854292690f30D8052313079f14045AEeC8', 'open': true, 'txHash': '0x0c43f0d1196f14e64cc2fbf157376ec67ed16ad2d1c8224b6d6ea558c19e24ff'}
const test = async (OBJ) => {

    let save = await db.loadToDB(OBJ)
    console.log(save)
}
 */
//test(obj)