
const { DB } = require('../scripts/storage/storage.js')
const { OP } = require('../scripts/rpcCall')
const { sleep } = require('../scripts/sleep')
const { getPrice } = require('../scripts/getPrice')
const { tokenInfo } = require('../scripts/tokenInfo')
const { buildCallData } = require('../scripts/swap/simulate/builder')
const { sellToken } = require('../scripts/swap/sellv2')
const { ethers } = require('ethers')
require('dotenv').config()
/**
 * The Manager function will call all open transaction from the DB
 * then call paitLQ to compute the current rpice of the token
 * if the token is above tp then initiate sell, if note the reapeat process every 4 seconds
 */

 const db = new DB(process.env.DB_END_POINT)
const rpc = new OP(process.env.BASE_RPC)


async function maneger(){

        try{

            while(true){
                
                let list = await db.getOpenTxs()

                for(let i = 0 ; i < list.length; i++){

                    let price = Number(list[i].price).toFixed(18)
                    let poolAddress = list[i].poolAddress

                    let id = list[i].id
                    let tokenAddress = list[i].token
                    let txHash = list[i].txHash

                    //get price get the actual LQ of token pools
                    // if one of this pools is empty or drain the return will be null or false
                    let actualPrice = await getPrice(tokenAddress,poolAddress)
                    let symbol = await tokenInfo(tokenAddress)

                    //MANAGE WHEN LQ WAS RUG, MEANING THEIR IS NO LQ
                    if(!actualPrice){

                        console.log(`${symbol['ticker']} `+'Token WAS RUG, CLOSING POS IN DB\n')

                        //change status on db to rug 
                        let response = await db.changeStatus(id)

                        //updated was sucessfull & error
                        if(response.status === 200){

                            console.log('position was close on DB but it was a rug MY G')

                        } else {
                            console.log('ERROR changing the status of a TRANSACTION')
                        }

                    } 

                    //if token has LQ we get the price to log the pnl
                    //and if price is above target TP sell the token
                    let PNL = calculateProfit(price, actualPrice)
                    let pnl = PNL.toFixed(2)


                    /**somethins the pnl is negative 
                     * because of uniswap get pairLiquiduty Function
                     * the return values are not always with WETH LQ in the index 0
                     * so my rpoach was to just slice the - of the string
                     */
                    if(pnl.indexOf('-') == -1){//if pnl is -1 is not a negative number

                        console.log(`${symbol['ticker']}: ${tokenAddress}  PNL: %`,pnl)

                        //if pnl is over %25 we want to sell
                        if(pnl * 1 > 25.00){

                            //check for status on database to be open
                            let s = await db.status(id)

                            if(s == true){//if tx is open it means we can close the trade by selling

                                //i want to simulate the approve and sell of the tokens

                                try{

                                    let tx = await rpc.si


                                } catch(e){

                                }

                                let tx = await sellToken(tokenAddress, txHash)

                                console.log(`${symbol['ticker']}`,`SELL PNL %${pnl}\nSELL TXhash: `, tx.hash,'\n')

                                //change the transaction status to close
                                //meaning we no longer have an open position
                                let response = await db.changeStatus(id)

                                //check all the updates on the db are good
                                if (response.status != 200){

                                    console.log('couldnt load tx to DB')

                                } else {

                                    console.log('tx save to DB\n')
                                }

                               
                            }
                        }

                        } else {

                            /** while  nPnl is not bigger than %25
                             * we will just print the pnl
                             * if nPnl passes %25:
                             * we will sell and console the pnl of the sell and txHash
                            */

                            let nPnl = ""+pnl.slice(1)

                            console.log(`${symbol['ticker']}: ${tokenAddress}  PNL: %`,nPnl)

                            if(nPnl * 1 > 25.00){

                                // check is status is open, to not try to sell the rug
                                let s = await db.status(id) 

                                if(s == true){

                                    let tx = await sellToken(tokenAddress, txHash)

                                    let response = await db.changeStatus(id)

                                    if (response.status != 200){
                                        console.log('couldnt load tx to DB')
                                    } else {
                                        console.log('tx save to DB\n')
                                    }

                                    console.log(`${symbol['ticker']}`,`SELL PNL %${nPnl}\nSELL TXhash: `, tx.hash,'\n')
                                }
                            }
                        }    
                } 

                console.log('=======================================')
                await sleep(7000)

            }    
        
        } catch(e){
            console.log('scan err: \n', e)
        }
    
    }

function calculateProfit(initialPrice, finalPrice) {
    // Calculate the difference
    const difference = finalPrice - initialPrice;
    
    // Calculate the percentage change (profit)
    const profitPercentage = (difference / initialPrice) * 100;
    
    return profitPercentage
    }
      
maneger()