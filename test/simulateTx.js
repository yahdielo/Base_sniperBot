const { OP } = require('../scripts/rpcCall')
const { ethers } = require('ethers')
require('dotenv').config()

const rpc = new OP(process.env.BASE_SELLER_RPC)

function sliceOutputData(){

}
let topicSwap = '0xd78ad95fa46c994b6551d0da85fc275fe613ce37657fb8d5e3d130840159d822'
async function testSimulate(){
  let tx = await rpc.simulate('0x698DC45e4F10966f6D1D98e3bFd7071d8144C233')
  /** THE bellow code is to hanfdle the fisrt simulation call data
   * cleaning it, gett the info to build the sell transacton
   *  the amount to sell address to and so on
   */
  //to get output tokens of this transaction
  let swapLog = tx[0].logs
  let swapLogIndex = swapLog.length - 1
  let swapLogData = swapLog[swapLogIndex]
  let logData = swapLogData.data
  
 
  let sliceAmountB = logData.slice(logData.length - 64, logData.length)
  console.log('Slicing amount B\n',sliceAmountB )

  //convert the raw hex data no human readable
  let decimal = tx[1]

  let amountTokenBack = ethers.formatUnits('0x'+sliceAmountB,Number(decimal))

    console.log('test simulate',amountTokenBack)
  
    
}

testSimulate()