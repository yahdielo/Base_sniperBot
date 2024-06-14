const { OP } = require('../../rpcCall')
const { BUILDER } = require('../../swap/simulate/builder')
require('dotenv').config()

const rpc = new OP(process.env.BASE_SELLER_RPC)
const builder = new BUILDER()

async function simulateBundle(tokenAddress){
  
  let tx = await rpc.simulate(tokenAddress)

  if(!tx){
    console.log('ERROR: when calling rpc.simulate return was none\n')
    return false
  }

  let sellCallData = builder.buildSellCallData(tx)//this return buyCalldata, sellcallAta and approve call data

  let bundle = await rpc.simulateBAS(sellCallData)

  if (bundle.data.result){ 
    console.log('Bundle execution Success\n')
    return true
  }
  else{

    return false
  }
  
}

module.exports = { simulateBundle }