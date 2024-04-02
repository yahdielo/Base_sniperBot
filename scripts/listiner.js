const { ethers } = require("ethers");
const { dataDecoder } = require('./decodeData');
const { universalRouter, universalRouterm } = require('./vars');
require('dotenv').config();

const wsProvider = new ethers.WebSocketProvider(process.env.BASE_ENDPOINT);
const universalRouterABI = require('./ABIs/universalRouterABI.json');

//contracts intances for univ2 and v3 factory to track new pools
const v3FactContract = new ethers.Contract(V3FactoryAdd, universalRouterABI , wsProvider);
const v2FactContract = new ethers.Contract(Uniswapv2FactoryAddress, uniV2Abi, wsProvider);


async function main() {
    
    const v3poolCreated = v3FactContract.filters.PoolCreated();

            try{
                
                v3FactContract.on( v3poolCreated , (event) =>{
                    console.log('new POOL created on UniswapV3')
                })
                
                await delay(2000) 
                } catch (err) {
                //dont know is this is good practice but i get a lot of error for rate milit exeeded
                //console.log(err);
            }
}

main().catch((err) => {
    console.log(err);
    process.exitCode = 1;
})

