const { ethers} = require('ethers')
const { defi } = require('../vars')
const { OP } = require('../rpcCall');
const { load } = require('../load')
//const { getTokenBalance } = require('../tokenBalance')
require('dotenv').config()
/** this module is to swap tokens from the uniswapv2 router02 */
const data = load()
/**get pool address  */
// getPair(address tokenA, address tokenB) function that returns the address of the pair contract
/** then calla  */
// function getReserves() public view returns (uint112 _reserve0, uint112 _reserve1, uint32 _blockTimestampLast)
// to get the reserves / liquidity of the tokens, from this i can get price , token0 / token1 = price

const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.WALLET0, provider);

// class for rpc request
let rpc = new OP(provider);

//contract router instance
const abi = require('../ABIs/uniswapV2Router02.json')
const router02Add = '0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24'
const router = new ethers.Contract(router02Add, abi, signer)

//facotry intance
const factAbi = require('../ABIs/v2FactoryABI.json')
const factoryAdd = defi.uniswapv2Factory
const factory = new ethers.Contract(factoryAdd, factAbi, signer)

//standar token abi
const tokenAbi = require('../ABIs/erc20.json');

//weth address
let weth = '0x4200000000000000000000000000000000000006'

async function sellToken(token){


    //token contract intance to get token decimal
    let tokenContract = new ethers.Contract(token, tokenAbi, signer)
    let decimal = await tokenContract.decimals();
    let decimals = Number(decimal) //Number() to conver bigInt to number

    //get token balance and add sell the whole amount
    //let balance = await getTokenBalance(token)
    //console.log('total tokens to sell',balance, 'balance type', typeof balance)

    let myBalance = await tokenContract.balanceOf('0xb4d0bd19178EA860D5AefCdEfEab7fcFE9D8EF17')
    let balance = ethers.formatUnits(myBalance,decimals);
    console.log(balance)

    let amountIn = ethers.parseUnits(balance, decimals) //convert to big int

    //load the lote size we put in and thats the minimum we get back
    let amountOutMin = ethers.parseUnits('0')//data.lote)//amount min is lote size
  
    let path = [token,weth]

    const deadline = Math.floor(Date.now() / 1000) + 60 * 2; // Deadline in 2 minutes

    /*aprove router02 to spend tokens*/
    let approve = await tokenContract.approve(router02Add, amountIn)
    await approve.wait()
    console.log('spending approve',approve.hash)

    try {
        let tx = await router.swapExactTokensForETHSupportingFeeOnTransferTokens(amountIn, //the amount of input tokens to send.
            amountOutMin, //The amount of ETH to receive.
            path, //pait trading path
            signer.address, //recipient of the trade output
            deadline, //deadline, amount of time pass before revert
            {gasLimit : 500000}
            )
            await tx.wait()
            console.log('transaction hash',tx.hash)

    } catch(e){
        console.log(e)
    }
}
//sellToken("0x532f27101965dd16442E59d40670FaF5eBB142E4")
