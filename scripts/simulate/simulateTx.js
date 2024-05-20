const { OP } = require('../rpcCall')
const { buildCallData } = require('./buildCallData')
require('dotenv').config()

const rpc = new OP(process.env.BASE_SELLER_RPC)

async function simulateBundle(tokenAddress){
  
  let tx = await rpc.simulate(tokenAddress)

  let sellCallData = buildCallData.buildSellCallData(tx)//this return buyCalldata, sellcallAta and approve call data

  let bundle = await rpc.simulateBAS(sellCallData)

  if (bundle.data.result){ 
    console.log('Bundle execution Success')
    return true
  }
  else{

    return false
  }
  
}

module.exports = { simulateBundle }