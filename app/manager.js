
const { getTxFromDB } = require('../scripts/storage/getFromDB')
const { sleep } = require('../scripts/sleep')
const { getPrice } = require('../scripts/getPrice')
const { tokenInfo } = require('../scripts/tokenInfo')
const { ethers } = require('ethers')

/**
 * The Manager function will call all open transaction from the DB
 * then call paitLQ to compute the current rpice of the token
 * if the token is above tp then initiate sell, if note the reapeat process every 4 seconds
 */


async function maneger(){

        try{

            while(true){
                
                let list = await getTxFromDB()

                for(let i = 0 ; i < list.length; i++){

                    let price = Number(list[i].price).toFixed(18)
                    let tp = price * 0.25
    
                    let poolAddress = list[i].poolAddress
                    let tokenAddress = list[i].token
                    let actualPrice = await getPrice(tokenAddress,poolAddress)

                    if(actualPrice){
                        /** IF actual price on the pool is greater than price i bought
                         * then i log to the scrren the profit and sell the token
                         */
                        if(actualPrice >= tp){
        
                            let pnl = calculateProfit(price, actualPrice)
                            let symbol = tokenInfo(tokenAddress)

                            console.log(`token: ${symbol.ticker} PNL: %${pnl.toFixed(2)}`)
                        }
                        
                    }
                }  

                await sleep(4000)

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