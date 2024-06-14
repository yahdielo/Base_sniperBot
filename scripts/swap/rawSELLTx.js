const { ethers} = require('ethers')
const { defi } = require('../vars')
const { OP } = require('../rpcCall');
const { load } = require('../load')
const { DB } = require('../storage/storage')
require('dotenv').config()
/** this module is to swap tokens from the uniswapv2 router02 */

/**get pool address  */
// getPair(address tokenA, address tokenB) function that returns the address of the pair contract
/** then calla  */
// function getReserves() public view returns (uint112 _reserve0, uint112 _reserve1, uint32 _blockTimestampLast)
// to get the reserves / liquidity of the tokens, from this i can get price , token0 / token1 = price

const db = new DB()
const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.WALLET0, provider);

const rpc = new OP(process.env.BASE_RPC)

//erc20 abi
const tokenAbi = require('../ABIs/erc20.json')

async function rawSell(txHash){

    try{

        //loading lote size
        let info = load()
        let myWallet = info.setup.msgSender

        //get amount og tokens to sell
        let toSell = await rpc.getOutputAmount(txHash)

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


            //build the deadline
            const _deadline = Math.floor(Date.now() / 1000) + 60 * 2;//2 minutes
            const deadline = _deadline.toString(16)

            let sellData = `0x18cbafe5${amountToSell}${amountETHtoGetBack}00000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000${myWallet.slice(2)}00000000000000000000000000000000000000000000000000000000${deadline}0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000${tokenAddress.slice(2)}0000000000000000000000004200000000000000000000000000000000000006`

            return sellData

        }
        
     }catch(e){

        console.log(e)
    }
}
//sellToken('0xc83c07b22ca58461ab28dcae6318efa199926202','0xc273fc994d92d95a6d4fc2570180062336e3e2d033ea631b4913c105085dd684')
rawSell('0x7504a8067d43a798af80f05d8c0c4ab6ccfe5f84c6ea992c8c7edef07ab3e177')
//module.exports = { rawSell }

/**rw hex data
 * 64 
 64 
 42 
 40 
 8
 */
/**simulation data
 *  64 
 64 
 40 
 40 
 8
 */