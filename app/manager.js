const { ethers} = require('ethers')
const { OP } = require('../scripts/rpcCall')
const { defi } = require('../scripts/vars')
const { sellToken } = require('../scripts/swap/sellv2')
const fs = require("fs");

require('dotenv').config()
/** this module is intendet to work as part 2 of the main
 * ones the tokens are snipe , this module will monitor prices for tokens in wallet
 * and ones price reach a target swap back the tokens for eth for profit 
 */

const rpc = new OP(process.env.BASE_RPC)

//weth address
let weth = '0x4200000000000000000000000000000000000006'

const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.WALLET0, provider);
const tokenAbi = require('../scripts/ABIs/erc20.json')

//factory intance
const factAbi = require('../scripts/ABIs/v2FactoryABI.json')
const factoryAdd = defi.uniswapv2Factory
const factory = new ethers.Contract(factoryAdd, factAbi, signer)

let poolAbi = require('../scripts/ABIs/uniswapv2Pair.json');

 function load(){
     //pull data from the json
    const data = fs.readFileSync('trades.json', 'utf8');
    const jsonData = JSON.parse(data);
    return jsonData //return the data as obj
 }

 /** main funiton for this module */
async function scan(){
    /** this module will load data from json
     * call the rpc method get tokens for a list of tokens  owned by wallet
     * and pass the token address if we have a open trade means status is true
     * go ahuad get price ifprice target is met, call the swap
     */
    let jsonData = load();
    const wallet = '0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48';
    let tokenList = await rpc.getTokensList(wallet)

    //iterate inside the token list
    //pass each addres as a key to de data loaded from json
    /** */
    for(let i = 0; i < tokenList.length; i++){
        let tokenAddress = tokenList[i].contractAddress
        /** 
        if contract addrs is a key,
        * call getInfo(): pass contract address and price wish token was bought 
        * that info is in the json data
        *  */
       let tradeData = jsonData[tokenAddress+'']
        if(tradeData){ 

            if('open' == tradeData.status){//trade is open
                let amount = tokenList[i].tokenBalance 
                console.log(amount)

                let buyPrice = tradeData.price // entry price from trade 

                pairInf(tokenAddress,
                        buyPrice,
                        amount) //amount of tokens to sell

            }

        }
    }
}
async function pairInf(tokenAddress, buyPrice, amount){
    //token contract intance to get token decimal
    let tokenContract = new ethers.Contract(tokenAddress, tokenAbi, signer)
    let decimals = await tokenContract.decimals();

    //confirm pair exisit
    // function getPair(address tokenA, address tokenB) external view returns (address pair);
    let pairAddress = await factory.getPair(weth,tokenAddress);

    //pool contract intance]
    let poolContract = new ethers.Contract(pairAddress, poolAbi, signer)
    let [wethLq, tokenLq] = await poolContract.getReserves() //element 0 is weth

    //format big ints to get price
    let wethLQ = ethers.formatUnits(wethLq) 
    let tokenLQ = ethers.formatUnits(tokenLq, decimals) //dynamically add the decimals
   
    let price = wethLQ / tokenLQ

    let profitRange = buyPrice * 0.15 //profit range from 15 above

    let sellAmount = ethers.formatUnits(amount, decimals) //format amount from hex to string
    sellToken(tokenAddress, sellAmount, decimals)
    
}

scan()