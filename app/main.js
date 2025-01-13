
const { logEvents } = require('../scripts/Logs/logEvents');
const { isVerified } = require('../scripts/isVerified');
const {Utils} = require('../scripts/utils')
const { Swapper } = require('../scripts/swap/swapper.js')
const { ethers } = require('ethers');
const { OP } = require('../scripts/rpcCall');
const { DB } = require('../scripts/storage/storage.js')
const { defi } = require('../scripts/vars');
require('dotenv').config();


const endpoint = process.env.BASE_RPC;
const rpc = new OP(endpoint);
const db = new DB() 

const utils = new Utils()
const swapper = new Swapper(endpoint,process.env.WALLET0)

//@ This is the main module of this bot
// the first step is to scan new blocks for transaction to the uniswapv2Router
// ones a transaction is spotted ill log it for me
async function main(){
    console.log('Scanning for new Tokens....!!')
    
    while(true){
        //list of all transaction in the block
        let blockTxs = await rpc.getBlockTxs();
    
        //loop inside all transaction to find the ones directed to uniswapV2
        for ( let i = 0; i < blockTxs.length; i++){

            //if a transaction to key matchs uniswapRouter02 will check the function is calling
            if('uniswapV2Router02' == defi['' + blockTxs[i].to]){

                //get the name of the function sender calling by slicing the first 9 bytes of the call data
                let selector = blockTxs[i].input.slice(0,10)
    
                //if the function selector matchs addLiquidityETH probaly a new pool is being created
                if('addLiquidityETH' == defi.selectors['' + selector]){

                    //get token address from call data
                    let Address =  blockTxs[i].input.slice(34, 74);
                    let tokenAddress = '0x'+Address

                    /** SECURITY BLOCK*/
                    let isVerifyObj = await isVerified(tokenAddress)// retusn false if contract is no verify
                    /* 
                    ADD BYTE CODE CHECK
                    FOR MALITIUS CONTRACT F()
                        ->>////here
                    */
                        let bytecode = await rpc.getBytecode(tokenAddress);
                        let scanResult = utils.scanBytecodeForSelectors(bytecode)

                    if(isVerifyObj == false || scanResult == false ){
                        console.log('*************BAD ACTOR************')
                        // bad actor 0xA8d54b502564F32e6b6f5F7504DAd870e116ff80

                    } 
                    else {
                        //log the token we found
                        await logEvents(blockTxs[i]);
                        //simulate and buy with sniper function
                        let txHash = await swapper.snipe(tokenAddress)
                        console.log(txHash)
                        console.log(`Tx: https://basescan.org/tx/${txHash}`)
                        //get tx reciept to get tx info
                        let txObj = rpc.txReceipt(txHash);
                        let logsLength = txObj.logs.length 
                        if (logsLength == 0){
                            console.log("fishi Stuff didnt buy")
                        }else{
                            let data = txObj.logs[logsLength-1]
                            let hexAmount = '0x'+data.slice(127,127+64)
                            let amount = ethers.formatUnits(hexAmount,isVerifyObj.decimals)
                            console.log('cantidad comprada',amount);
                        }
 
                        //console.log('this is buy obj',buyObj);

                        /*
                         if (buyObj){

                            let s = await db.loadToDB(buyObj) 

                            if(s['status'] == 200){
                                console.log('transaction was save to DB')   
                            }

                            }*/
                         
                    }
                }
               }
            }
            await utils.sleep(2000);
        }
    }

    //logEvents(tx);

main().catch((e) => {
    console.log(e);
})