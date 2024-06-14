const { pairLQ } = require('../../getPairLQ')
const { load } = require('../../load')
const { ethers } = require('ethers')
require('dotenv').config();


class BUILDER {
   /** The builder class is use to building call data in the lowest level
    * currenlty it build BAS call data
    * BAS: BUY APPROVE SELL
    * and is for uniswap Routerv2 wish is old tot he universal router
    * i gues this call data can also be impemented for sushiswap v2
    */
   constructor(){}
   
   async  buildBuyCallData(token){//token addres slice 0x
      /** builds buy call data
       * for function swapExactETHforTOKENs()
       */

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
      let number = actualAmountOut 
   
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
      console.log('ERR buildBuyCalldata\n',e)
   }
   }

   buildApprove(amountToSell){
      //this approve is for uniswapRouter02
      let uniswapRouter = '4752ba5dbc23f44d87826276bf6fd6b1c372ad24'
      let CallData = `0x095ea7b3000000000000000000000000${uniswapRouter}${amountToSell}`
      return { 'callData': CallData}
   }

   async preSellSimulation(toSell){  
   try{

      //loading lote size
      let info = load()
      let myWallet = info.setup.msgSender

      let tokenAddress = toSell[2].address

      //getting decimal places of token
      //token contract intance
      let tokenContract = new ethers.Contract(tokenAddress, tokenAbi, signer)
      let decimals = await tokenContract.decimals()

      //formatThe data
      let hexData =  toSell[toSell.length - 1]
      let rawHexData= hexData.data
      let hexAmount =  '0x' + rawHexData.slice(194)
      let amounToSell = ethers.formatUnits(hexAmount, decimals) //decode the hex value
      console.log(amounToSell)

      if (amounToSell != 0){

            let amountToSell =  rawHexData.slice(194)
            //build the minimun to get back for eth with lote from the set up
            //the minimun to get back is lote -%5
            let rawLote = ethers.parseUnits(info.setup.lote)
            let lote = rawLote.toString(16) //convert lote to hex

            
            /** this process is to convert a string 0.001 to the raw value for the evm*/
            let mSpace = '0000000000000000000000000000000000000000000000000000000000000000'
            let sliceSpace = mSpace.slice(lote.length)
            let amountETHtoGetBack= sliceSpace+lote

            console.log(amountETHtoGetBack)

            //build the deadline
            const _deadline = Math.floor(Date.now() / 1000) + 60 * 2;//2 minutes
            const deadline = _deadline.toString(16)

            let sellData = `0x18cbafe5${amountToSell}${amountETHtoGetBack}00000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000${myWallet.slice(2)}00000000000000000000000000000000000000000000000000000000${deadline}0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000${tokenAddress.slice(2)}0000000000000000000000004200000000000000000000000000000000000006`

            return sellData
            
      } else {

            let amountToSell =  rawHexData.slice(194-64, 194)
            //build the minimun to get back for eth with lote from the set up
            //the minimun to get back is lote -%5
            let rawLote = ethers.parseUnits(info.setup.lote)
            let lote = rawLote.toString(16) //convert lote to hex

            
            /** this process is to convert a string 0.001 to the raw value for the evm*/
            let mSpace = '0000000000000000000000000000000000000000000000000000000000000000'
            let sliceSpace = mSpace.slice(lote.length)
            let amountETHtoGetBack= sliceSpace+lote

            console.log(amountETHtoGetBack)

            //build the deadline
            const _deadline = Math.floor(Date.now() / 1000) + 60 * 2;//2 minutes
            const deadline = _deadline.toString(16)

            let sellData = `0x18cbafe5${amountToSell}${amountETHtoGetBack}00000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000${myWallet.slice(2)}00000000000000000000000000000000000000000000000000000000${deadline}0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000${tokenAddress.slice(2)}0000000000000000000000004200000000000000000000000000000000000006`

            return sellData

      }  
   } catch(e) {

         console.log(e)
   }

   }

   buildSellCallData(tx){ 
    
      console.log('building SellCallData....!')
      try {
         //this call data is neded to simulate the whole bundle

         let buyCallData = tx[0].calls[0].input

         let loadData = load()
         let myWallet = loadData.setup.msgSender.slice(2)
         //@DEV
         //build the minimun to get back for eth with lote from the set up
         //the minimun to get back is lote -%5
         let rawLote = ethers.parseUnits(loadData.setup.lote)
         let lote = rawLote.toString(16)

         /** this process is to convert a string 0.001 to the raw value for the evm*/
         let mSpace = '0000000000000000000000000000000000000000000000000000000000000000'
         let sliceSpace = mSpace.slice(lote.length)
         let amountETHtoGetBack= sliceSpace+lote


         /** THE bellow code is to hanfdle the fisrt simulation call data
         * cleaning it, gett the info to build the sell transacton
         *  the amount to sell address to and so on
         */

         let swapData = tx[0].calls[0].input
         let tokenAddress = swapData.slice(swapData.length - 40)
         
         //@dev:
         //to get output tokens of the buy simulation transaction
         let swapLog = tx[0].logs
         let swapLogIndex = swapLog.length - 1
         let swapLogData = swapLog[swapLogIndex]
         let logData = swapLogData.data
   
         //@NOTE
         //raw hex of the exact amount we want to sell, from the buy swap logs
         //this is the amount of token we purchqase
         let amountTokentoSell = logData.slice(logData.length - 64, logData.length)

         //build the deadline
         const _deadline = Math.floor(Date.now() / 1000) + 60 * 2;//2 minutes
         const deadline = _deadline.toString(16)

         let sellData = `0x18cbafe5${amountTokentoSell}${amountETHtoGetBack}00000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000${myWallet}00000000000000000000000000000000000000000000000000000000${deadline}0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000${tokenAddress}0000000000000000000000004200000000000000000000000000000000000006`

         let approveCallData = this.buildApprove(amountTokentoSell, tokenAddress)

         return {
                  'buyCallData': buyCallData,
                  'sellCallData':sellData, 
                  'approveCallData':approveCallData,
                  'tokenAddress': tokenAddress 
               }
         } catch (e){
            console.log('ERR BUILDING sellCallData: \n',e)
            return 
         }
   }

   

}

module.exports = { BUILDER }