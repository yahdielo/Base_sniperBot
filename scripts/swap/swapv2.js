const { ethers} = require('ethers')
const { defi } = require('../vars')
require('dotenv').config()
/** this module is to swap tokens from the uniswapv2 router02 */

/**get pool address  */
// getPair(address tokenA, address tokenB) function that returns the address of the pair contract
/** then calla  */
// function getReserves() public view returns (uint112 _reserve0, uint112 _reserve1, uint32 _blockTimestampLast)
// to get the reserves / liquidity of the tokens, from this i can get price , token0 / token1 = price

const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.WALLET0, provider);
const tokenAbi = require('../ABIs/erc20.json')

//contract router instance
const abi = require('../ABIs/uniswapV2Router02.json')
const router02Add = defi.uniswapV2Router02
const router = new ethers.Contract(router02Add, abi, signer)

//facotry intance
const factAbi = require('../ABIs/v2FactoryABI.json')
const factoryAdd = defi.uniswapv2Factory
const factory = new ethers.Contract(factoryAdd, factAbi, signer)

//weth address
let weth = '0x4200000000000000000000000000000000000006'

let poolAbi = require('../ABIs/uniswapv2Pair.json')

async function buyTokenWithEthV2(token){

    //token contract intance to get token decimal
    let tokenContract = new ethers.Contract(token, tokenAbi, signer)
    let decimals = await tokenContract.decimals();

    //confirm pair exisit
    // function getPair(address tokenA, address tokenB) external view returns (address pair);
    let pairAddress = await factory.getPair(weth,token);

    //pool contract intance]
    let poolContract = new ethers.Contract(pairAddress, poolAbi, signer)
    let [wethLq, tokenLq] = await poolContract.getReserves() //element 0 is weth

    let wethLQ = ethers.formatUnits(wethLq) 
    let tokenLQ = ethers.formatUnits(tokenLq, decimals) //ill have to dynamically add the decimals
    console.log(wethLQ, tokenLQ)

    //if weth liquidity is less than a ETH probably not a good idea to buy
    if(wethLQ < 0.3) //around 1k
    {
        console.log(wethLQ)
        console.log('liquidity to low')
        return
    }else {
        // function swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline)
    
        let price = wethLQ / tokenLQ
        console.log(price.toFixed(18))
        let toBuy = 0.0001 //amount of ether to buy

        let out = toBuy / price
    
        let amountOut = ethers.parseUnits(out+'', 18)
        console.log(amountOut)
        let amountOutmin = ethers.parseUnits('0', 18)
        console.log(ethers.formatUnits(amountOutmin, 18))
        let path = [weth,token]
        const deadline = Math.floor(Date.now() / 1000) + 60 * 2; // Deadline in 2 minutes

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
        let tx = await router.swapExactETHForTokens(amountOutmin, path, signer.address, deadline, 
            { value : ethers.parseEther('0.001'), //vaue is hard coded to around $10
            gasLimit: 300000}) //in the future i can make gas dinamyc

        //wait for transaction completion
        await tx.wait()

        console.log('compare to actual amount bougth',ethers.formatUnits(amountOutmin, 18))
        console.log('transaction completed\n',tx.hash)
        
    }
}
buyTokenWithEthV2('0x698dc45e4f10966f6d1d98e3bfd7071d8144c233')
