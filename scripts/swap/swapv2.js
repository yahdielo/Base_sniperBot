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

//contract router instance
const abi = require('../ABIs/uniswapV2Router02.json')
const router02Add = defi.uniswapV2Router02
const router = new ethers.Contract(router02Add, abi, signer)

//facotry intance
const factAbi = require('../ABIs/v2FactoryABI.json')
const factoryAdd = defi.uniswapv2Factory
const factory = new ethers.Contract(factoryAdd, factAbi, signer)


//tokens1
let luna = '0x698dc45e4f10966f6d1d98e3bfd7071d8144c233'

async function buyTokenWithEthV2(token1){

    let weth = '0x4200000000000000000000000000000000000006'

    //confirm pair exisit
    // function getPair(address tokenA, address tokenB) external view returns (address pair);

    let pairAddress = await factory.getPair(weth,token1);
    //pool contract intance]
    let poolAbi = require('../ABIs/uniswapv2Pair.json')
    let poolContract = new ethers.Contract(pairAddress, poolAbi, signer)
    let lq = await poolContract.getReserves() //element 0 is weth
    let lq1 = ethers.formatUnits(lq[0])

    //if weth liquidity is less than a ETH probably not a good idea to buy
    if(lq1 < 1)
    {
        console.log('liquidity to low')
        return
    }else {
        // function swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline)

        let amountOutMin = ethers.parseUnits('0', 18)
        let path = [weth,token1]
        const deadline = Math.floor(Date.now() / 1000) + 60 * 2; // Deadline in 2 minutes

        //weth contrtact instance
        //const wethAbi = require('../ABIs/WETHABI.json')
        //let WETH = new ethers.Contract(weth, wethAbi, signer);

        //approve router to spend Weth on my behalf
        //let approve = await WETH.approve(router02Add, ethers.parseUnits('10000', 18))
        //await approve.wait()
        //console.log('weth to router spending approve',approve.hash)

        //initialize the swap
        let tx = await router.swapExactETHForTokens(amountOutMin , path, signer.address, deadline, 
             { value : ethers.parseEther('0.0031'), //vaue is hard coded to around $10
             gasLimit: 300000}) //in the future i can make gas dinamyc

        //wait for transaction completion
        await tx.wait()

        console.log('transaction completed\n',tx)
    }
}
buyTokenWithEthV2(luna)