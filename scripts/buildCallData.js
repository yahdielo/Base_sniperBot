;
const { pairLQ } = require('./getPairLQ')
const { load } = require('./load')
require('dotenv').config();

/** This module returns the build call data
 * for swapExactEthforTokens
 * lote size is 0.003
 */
 const buildCallData = {
   
      buildBuyCallData : async  function (token){//token addres slice 0x

      let userInfo = load()
      let myWalletLen = userInfo.setup.msgSender.length
      let _myWallet = userInfo.setup.msgSender
      let myWallet = _myWallet.slice(2, myWalletLen)
      let tokenAddress = token.slice(2,token.length)
   
      try {
         //get price and format it
         let [price, decimal] = await pairLQ('0x'+tokenAddress)
     
    
      let ethAmount = userInfo.setup.lote * 1
      let amount = ethAmount.toFixed(18) /  price
   
      let _amountOut = amount 
      let _amount = _amountOut.toString()
      let actualAmountOut = _amount.slice(0, _amount.indexOf('.'))
      let number = actualAmountOut * 1
   
      //build the amountOutmin data
      let mSpace = '0000000000000000000000000000000000000000000000000000000000000000'
      let hex = number.toString(16)
      let toSlice = mSpace.length - hex.length
      let newString = mSpace.slice(0, toSlice)
      let amountOutData = newString + hex
   
      //build the deadline
      const _deadline = Math.floor(Date.now() / 1000) + 60 * 2;//2 minutes
      const deadline = _deadline.toString(16)
      
      let swapData = `0x7ff36ab5${amountOutData}0000000000000000000000000000000000000000000000000000000000000080000000000000000000000000${myWallet}00000000000000000000000000000000000000000000000000000000${deadline}00000000000000000000000000000000000000000000000000000000000000020000000000000000000000004200000000000000000000000000000000000006000000000000000000000000${tokenAddress}`

      return [swapData, decimal]//string  
   } catch(e) {
      consolw.log('ERR buildBuyCalldata\n',e)
   }
   }

   

}

module.exports = { buildCallData }