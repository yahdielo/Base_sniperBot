const { ethers} = require('ethers')
const { defi } = require('../vars')
const { OP } = require('../rpcCall');
const { load } = require('../load')
require('dotenv').config()
/** this module is to swap tokens from the uniswapv2 router02 */

/**get pool address  */
// getPair(address tokenA, address tokenB) function that returns the address of the pair contract
/** then calla  */
// function getReserves() public view returns (uint112 _reserve0, uint112 _reserve1, uint32 _blockTimestampLast)
// to get the reserves / liquidity of the tokens, from this i can get price , token0 / token1 = price

const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.WALLET0, provider);

const rpc = new OP(process.env.BASE_RPC)

//erc20 abi
const tokenAbi = require('../ABIs/erc20.json')

//contract router instance
const abi = require('../ABIs/uniswapV2Router02.json')
const router02Add = defi.uniswapV2Router02
const router = new ethers.Contract(router02Add, abi, signer)

//weth address
let weth = '0x4200000000000000000000000000000000000006'

//factory intance
const factAbi = require('../ABIs/v2FactoryABI.json')
const factoryAdd = defi.uniswapv2Factory
const factory = new ethers.Contract(factoryAdd, factAbi, signer)

let poolAbi = require('../ABIs/uniswapv2Pair.json');
const { getTokenBalance } = require('../tokenBalance');

async function sellToken(tokenAddress, txHash){

    try{
        console.log(txHash)
        //loading lote size t
        let info = load()
        let lote = info.setup.lote
        //getting decimal places of token
        //token contract intance
        let tokenContract = new ethers.Contract(tokenAddress, tokenAbi, signer)
        let decimals = await tokenContract.decimals();

        //get amount og tokens to sell
        let toSell = await rpc.getOutputAmount(txHash)

        //formatThe data
        let hexData =  toSell[toSell.length - 1]
        let rawHexData= hexData.data
        let hexAmount =  '0x' + rawHexData.slice(194)
        let amounToSell = ethers.formatUnits(hexAmount) //decode the hex value

        if (amounToSell == 0){

            let amount =  '0x' + rawHexData.slice(194 - 64, 194)
            let amoutTosell = ethers.formatUnits(amount)
    
            let amountIn = ethers.parseUnits(`${amoutTosell }`, decimals) //convert to big int, added - 10 token for tax 

            //amount eth to get back now is hard coded, have to make it dynamic
            let amountOutMin = ethers.parseUnits(lote, 18)
            let path = [tokenAddress,weth]

            const deadline = Math.floor(Date.now() / 1000) + 60 * 2; // Deadline in 2 minutes

            /*aprove router02 to spend tokens*/
            let approve = await tokenContract.approve(router02Add, amountIn)

            await approve.wait()
            console.log('spending approve:\n',approve.hash)

            let tx = await router.swapExactTokensForETH(amountIn, //the amount of input tokens to send.
                                                        amountOutMin, //The amount of ETH to receive.
                                                        path, //pait trading path
                                                        signer.address, //recipient of the trade output
                                                        deadline, //deadline, amount of time pass before revert
                                                        {gasLimit : 300000}
                                                        )
            await tx.wait()
            return tx


        }
        console.log('\nAmount of tokens to sell', amounToSell)
    
    
        let amountIn = ethers.parseUnits(`${amounToSell}`, decimals) //convert to big int, added - 10 token for tax 

        //amount eth to get back now is hard coded, have to make it dynamic
        let amountOutMin = ethers.parseUnits(lote, 18)
        let path = [tokenAddress,weth]

        const deadline = Math.floor(Date.now() / 1000) + 60 * 2; // Deadline in 2 minutes

        /*aprove router02 to spend tokens*/
        let approve = await tokenContract.approve(router02Add, amountIn)

        await approve.wait()
        console.log('spending approve:\n',approve.hash)

        let tx = await router.swapExactTokensForETH(amountIn, //the amount of input tokens to send.
                                                    amountOutMin, //The amount of ETH to receive.
                                                    path, //pait trading path
                                                    signer.address, //recipient of the trade output
                                                    deadline, //deadline, amount of time pass before revert
                                                    {gasLimit : 300000}
                                                    )
        await tx.wait()
        return tx

    } 
    catch(e){

        console.log("ERROR SELLING TOKENS: sellv2.js\n", e)
    }
}
//sellToken('0xc83c07b22ca58461ab28dcae6318efa199926202','0xc273fc994d92d95a6d4fc2570180062336e3e2d033ea631b4913c105085dd684')
module.exports = { sellToken }