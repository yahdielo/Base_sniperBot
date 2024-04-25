const { ethers } = require('ethers')
const { defi } = require('../vars')
require('dotenv').config()
/** this module is to swap tokens from the uniswapv2 router02 */

// for some reason they are 2 diferent router02 , so we will need to first get the right one
// to be able to call the swap


/** to get right v2 router i need to call */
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

async function swapv2(){

    let luna = '0x2a088001afeff9c51e756ce1c934a9c7d0a7145c'
    let weth = '0x4200000000000000000000000000000000000006';

    //confirm pair exisit
    // function getPair(address tokenA, address tokenB) external view returns (address pair);
    let pairAddress = await factory.getPair(weth, luna);
    console.log(pairAddress)

    //swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline)
}
swapv2()