/** */
const { ethers } = require('ethers')
const { OP } = require('../scripts/rpcCall')
const { DB } = require('../scripts/storage/storage')
const { Swapper } = require('../scripts/swap/swapper.js')
const { load } = require('../scripts/load')
const {Utils} = require('../scripts/utils')
require('dotenv').config()
// set up signer
const utils = new Utils()
const data = load()
//ethers signer and provider
const provider = new ethers.JsonRpcProvider(process.env.BASE_SELLER_RPC)
const signer = new ethers.Wallet(process.env.WALLET0,provider)
//simulator intance 
const sniperAbi = require('../scripts/ABIs/sniperAbi.json');
const sniper = new ethers.Contract(data.sniperAddress,sniperAbi,signer)

let brett = "0x532f27101965dd16442E59d40670FaF5eBB142E4"
const enpoint = process.env.BASE_SELLER_RPC
const pvk = process.env.WALLET0
const swapper = new Swapper(enpoint,pvk)


const rpc = new OP(process.env.BASE_RPC)
const db = new DB(process.env.DB_END_POINT)
 obj = {'address': '0xa62ec55f846ae05a7f9fba6be31393ce7750aab1', 'buyPrice': '0.000000000012040074', 'lote': 1e-05, 'pool_address': '0xB82F01854292690f30D8052313079f14045AEeC8', 'open': true, 'txHash': '0x0c43f0d1196f14e64cc2fbf157376ec67ed16ad2d1c8224b6d6ea558c19e24ff'}
async function test(){
    try {
        let byteCode = await rpc.getBytecode("0x839e302a7a59191dbeaf5b3fe5ea3fc9df0a8809")
        console.log(byteCode)
        let result = utils. scanBytecodeForSelectors(byteCode)
        
    }catch(e){
        console.log(e)
        return{
            status:false
        }
    }
    
} /**
const testLoadToDB = async (OBJ) => {

    let save = await db.loadToDB(OBJ)
    console.log(save)
}
async function test(token){
    let tx = await sniper.snipe(token,signer.address,
        { value : ethers.parseEther(data.lote, 'ether'), //vaue is hard coded to around $10
                         gasLimit: 300000})
    console.log(tx)

}
**/

//test();