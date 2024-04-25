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

//pool contract intance
//tokens
let luna = '0xfF6825c6D524448AA53d9AFeeF2a6e208D35eF09'
let weth = '0x4200000000000000000000000000000000000006';

async function swapv2(token0, token1){

    //confirm pair exisit
    // function getPair(address tokenA, address tokenB) external view returns (address pair);
    let pairAddress = await factory.getPair(token0, token1);
    console.log(pairAddress)

    //pool contract intance]
    let poolAbi = require('../ABIs/uniswapv2Pair.json')
    let poolContract = new ethers.Contract(pairAddress, poolAbi, signer)
    let lq = await poolContract.getReserves() //element 0 is weth
    let lq1 = ethers.formatUnits(lq[0])

    //if weth liquidity is less than a ETH probably not a good idea to buy
    if(lq1 < 1)
    {
        return
    }
}
swapv2(weth,luna)