const { ethers } = require('ethers');
const { OP } = require('./rpcCall');
require('dotenv').config();

const UniV2RouterABI = require('./ABIs/universalRouter.json');
let rpc = new OP(process.env.BASE_RPC);
const iface = new ethers.Interface(UniV2RouterABI);
//const iface = new ethers.Interface(popoAbi);

async function de(){

    let tx = await rpc.getTxByHash('0x393d35f07c9b51d94851716ad5ea853cbcde0f22d3f5d441432912ab05f0825b');
    dataDecoder(tx.input)
}
async function dataDecoder (txData) {

    //data must be pass as an object
    let dt = {
        data: txData
    }
    //decoding data
    let decoded = iface.parseTransaction(dt);
    console.log(decoded);

   
}
de();
module.exports = { dataDecoder };