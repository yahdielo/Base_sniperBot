const { OP } = require('../scripts/rpcCall')
const rpc = new OP(process.env.BASE_RPC)
const { load } = require('./load')
const { priceTarget } = require('./pirceTarget')
const { sellToken } = require('./swap/sellv2')

/** This module will recieve the data read from trades.json file
 * It will itirate in the tokensList from the rpc, with is all tokens the wallets own
 * it will look if the token address is a key for the object from the json
 * if it is and the status is open, then it will pass object to pairInfo()
 * obj content: 
 * --token address: addres of token we want to sell
 * --buyPrice: the price the token was purchase at
 * --amount to sell: the amount of token int he wllet to sell
 * 
 * @RETURN: obj fot maneger to pass to the pair info function
 *
 */
async function scan(){
  
    let jsonData = load()

    let tokenList = await rpc.getTokensList(wallet)
    //iterate inside the token list
    //pass each addres as a key to de data loaded from json
    for(let i = 0; i < tokenList.length; i++){
        let tokenAddress = tokenList[i].contractAddress
       
        // trade data is the content of the trade if key is true
       let tradeData = jsonData[tokenAddress+'']

        if(tradeData == true && 'open' == tradeData.status){ 

            let buyPrice = tradeData.buyPrice // entry price from trade 
            let loteSize = tradeData.lote
            let sellObj = priceTarget(tokenAddress, buyPrice, loteSize)

            if(sellObj){
                await sellToken(sellObj)
            }
        }
        
    }
}

module.exports = { scan }