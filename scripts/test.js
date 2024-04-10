const { OP } = require('./rpcCall');

require('dotenv').config();

const provider = process.env.BASE_RPC;
const rpc = new OP(provider);
 
async function test(){
    //const decimalToHex = dec => dec.toString(16);
    let blocks = await rpc.getTxByHash('0xff')
    
    console.log(blocks)

}
test();