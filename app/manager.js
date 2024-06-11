
const { DB } = require('../scripts/storage/storage.js')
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

const db = new DB()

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
                    if(!actualPrice){//if is no LQ then change status to close on db

                        console.log(`${symbol['ticker']} `+'Token WAS RUG, CLOSING POS IN DB\n')
                        //change status on db to rug and keep going
                        
                        let response = await db.changeStatus(id)

                        if(response.status === 200){

                            console.log('position was close on DB but it was a rug MY G')

                        } else {
                            console.log('ERROR changing the status of a TRANSACTION')
                        }

                    } 

                        let PNL = calculateProfit(price, actualPrice)
                        let pnl = PNL.toFixed(2)

                        if(pnl.indexOf('-') == -1){

                            console.log(`${symbol['ticker']}: ${tokenAddress}  PNL: %`,pnl)

                            if(pnl * 1 > 10.00 && db.status(id) == true){

                                let tx = await sellToken(tokenAddress, txHash)

                                console.log(`${symbol['ticker']}`,'sell TXhash: ', tx.hash)
                            }

                        } else {

                            console.log(`${symbol['ticker']}: ${tokenAddress}  PNL: %`,pnl.slice(1))

                            if(pnl.slice(1) * 1 > 10.00 &&  db.status(id) == true){
                                let tx = await sellToken(tokenAddress, txHash)
    
                                console.log(`${symbol['ticker']}`,'sell TXhash: ', tx.hash)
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