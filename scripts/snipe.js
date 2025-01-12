const ethers = require('ethers')
const sniperAbi = require('./ABIs/sniper00.json')
const load = require('./load')
require('dotenv').config();

const provider = new ethers.JsonRpcProvider(process.env.MAIN);
const signer = new ethers.Wallet(process.env.WALLET0, provider);
const sniper00Address = '0x1D046ba42DEC455a1899c2F53ad416Bd06E6Be3C'

const sniper00 = new ethers.Contract(sniper00Address,sniperAbi,signer)

let lote = "0.000001"
//** this file is to call the snipe function on Sniper00 */
async function snipe(tokenAddress){ 
    try{

        let tx = await sniper00.simulate.staticCall(tokenAddress,{ 
            value : ethers.parseEther(
                lote,
                'ether'), //vaue is hard coded to around $10
            gasLimit: 30000})


            console.log('transacton sucess\n\n', typeof tx)


    } catch(e){
        console.log(e)
        return e
    }

}
snipe('0x1D046ba42DEC455a1899c2F53ad416Bd06E6Be3C')
//module.exports = { snipe };