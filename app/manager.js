
const { getTxFromDB } = require('../scripts/storage/getFromDB')
const { sleep } = require('../scripts/sleep')
const { getPrice } = require('../scripts/getPrice')
const { tokenInfo } = require('../scripts/tokenInfo')
const { sellToken } = require('../scripts/swap/sellv2')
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
                    let poolAddress = list[i].poolAddress

                    let tokenAddress = list[i].token
                    let txHash = list[i].txHash
                    let actualPrice = await getPrice(tokenAddress,poolAddress)
                    let symbol = await tokenInfo(tokenAddress)

                    if(!actualPrice){

                        console.log(`${symbol['ticker']} `+'Token WAS RUG, CLOSING POS IN DB\n')
                        //change status on db to rug and keep going

                    } 

                        let PNL = calculateProfit(price, actualPrice)
                        let pnl = PNL.toFixed(2)

                        if(pnl.indexOf('-') == -1){

                            console.log(`${symbol['ticker']}: ${tokenAddress}  PNL: %`,pnl)

                            if(pnl * 1 > 10.00){
                                let tx = await sellToken(tokenAddress, txHash)
    
                                console.log('sell transaction Hash: ', tx.hash)
                            }
                        }else {

                            
                            console.log(`${symbol['ticker']}: ${tokenAddress}  PNL: %`,pnl.slice(1))

                            if(pnl.slice(1) * 1 > 10.00){
                                let tx = await sellToken(tokenAddress, txHash)
    
                                console.log('sell transaction Hash: ', tx.hash)
                            }
                        }
                             
                } 
                console.log('=======================================')

                await sleep(5000)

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