const { ethers} = require('ethers')
const { defi } = require('../vars')
require('dotenv').config()
//load bot set up
const { load } = require('../load')
// set up signer
const data = load()

//contract router instance
const routerAbi = require('../ABIs/uniswapV2Router02.json')
const router02Add = defi.uniswapV2Router02

//simulator
const simulatorAddress = data.simulatorAddress
const simulatorAbi = require('../ABIs/simulatorAbi.json');
const sniperAbi = require('../ABIs/sniperAbi.json');
//token abi
const tokenAbi = require('../ABIs/erc20.json')
//uniswap v2 pool abis
let poolAbi = require('../ABIs/uniswapv2Pair.json')
//facotry intance
const factAbi = require('../ABIs/v2FactoryABI.json')
const factoryAdd = defi.uniswapv2Factory

class Swapper{
    constructor(ProviderEndpoint,PVK){
        this.provider = new ethers.JsonRpcProvider(ProviderEndpoint)
        this.signer = new ethers.Wallet(PVK,this.provider)
        this.router = new ethers.Contract(router02Add, routerAbi, this.signer)
        this.simulator = new ethers.Contract(simulatorAddress,simulatorAbi,this.signer)
        this.sniper = new ethers.Contract(defi.sniperAddress,sniperAbi,this.signer)
        this.factory = new ethers.Contract(factoryAdd, factAbi, this.signer)
    }

    async pairInfo(tokenAddress){
        //token contract intance to get token decimal
        let tokenContract = new ethers.Contract(tokenAddress, tokenAbi, this.signer)
        let decimals = await tokenContract.decimals();
    
        //confirm pair exisit
        // function getPair(address tokenA, address tokenB) external view returns (address pair);
        let pairAddress = await this.factory.getPair(defi.weth,tokenAddress);
        
        if(!pairAddress){
            console.log('pair not exist')
            return
        }
    
        //pool contract intance]
        let poolContract = new ethers.Contract(pairAddress, poolAbi, this.signer)
        let [wethLq, tokenLq] = await poolContract.getReserves() //element 0 is weth
    
        if(wethLq < 0.4){
            console.log('liquidity to low')
            return
        }
    
        //format big ints to get price
        let wethLQ = ethers.formatUnits(wethLq) 
        let tokenLQ = ethers.formatUnits(tokenLq, decimals) //dynamically add the decimals
       
        let price = wethLQ / tokenLQ
        //price:string, decimals: number, address: string
        return [wethLQ ,price.toFixed(18), pairAddress, decimals ]
    }
    async buyTokenWithEthV2(tokenAddress){
  
        try {
         let [liquidity, price, pairAddress, decimals] = await this.pairInfo(tokenAddress)
     
         if(!liquidity){ //if lq to low dont buy
             return
         }
     
         /**MATH
          * get the amount to buy @ethAmount divide it by @price
          * get the amount of tokens you should get @amount
          * multiply the aproximate amoun of token you shoulf get  by 0.07 % to get approx slippage
          * then sub the tax to the amount you should get, this will cover a 2% slippage for pool fluctuations
          * @format: slice the amount out to after the decimal, and pass
          */
         
         let lote = data.lote
         let ethAmount = lote * 1
         let amount = ethAmount.toFixed(18) /  price
         let tax = amount * 0.05
         let _amountOut = amount - tax
         let _amount = _amountOut.toString()
         let actualAmountOut = _amount.slice(0, _amount.indexOf('.'))
     
         let amountOutmin = ethers.parseUnits(actualAmountOut,0)//format the amounts
         
         let path = [defi.weth,tokenAddress] //swapping path, from weth to token
         const deadline = Math.floor(Date.now() / 1000) + 60; // Deadline in 1 minutes
     
         /** 
         //weth contrtact instance
         //const wethAbi = require('../ABIs/WETHABI.json')
         //let WETH = new ethers.Contract(weth, wethAbi, signer);
     
         //approve router to spend Weth on my behalf
         //let approve = await WETH.approve(router02Add, ethers.parseUnits('10000', 18))
         //await approve.wait()
         //console.log('weth to router spending approve',approve.hash)
             */
     
         //initialize the swap
         /**/
         let tx = await this.router.swapExactETHForTokens(amountOutmin, //The minimum amount of output tokens that must be received for the transaction not to revert.
                                                     path, 
                                                     this.signer.address, //Recipient of the output tokens.
                                                     deadline, //Unix timestamp after which the transaction will revert.
                         { value : ethers.parseEther(ethAmount.toString(), 'ether'), //vaue is hard coded to around $10
                         gasLimit: 300000}) //in the future i can make gas dinamyc
     
         //wait for transaction completion
         await tx.wait()
     
         console.log('transaction completed\n',tx.hash,'\n')
     
         let priceAfter = await this.pairInfo(tokenAddress) //to get the price after execution 
     
         let obj = {
             'address' : tokenAddress,
             'buyPrice' : priceAfter[1],
             'lote' : lote * 1,
             'pool_address' : pairAddress.toString(),
             'open' : true,
             'txHash' : tx.hash.toString()
         }
         return obj
     
        } catch(e){
             console.log('buy transaction error: something when wrong ', e)
             return false
        }
     }

     async snipe(token){
         let tx = await this.sniper.snipe(token,this.signer.address,{
            value:ethers.parseUnits('0.00001'),gasLimit:1000000
        })
         tx.wait();
         return tx
     }

     async simulate(tokenAddress,amount){
         try {
            let sim = await this.simulator.simulate(tokenAddress,amount,{gasLimit:3000000})
            sim.wait()
            return sim

         } catch(e){
             return e}

     }
}
module.exports = { Swapper }
