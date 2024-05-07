const { OP } = require('../scripts/rpcCall');
const ethers = require('ethers')
require('dotenv').config();
const { badActor } = require('../scripts/badActor')

const provider = process.env.BASE_RPC;
const rpc = new OP(provider);


//@TODO: get the contractfactory abi to get reserve for each pair and get current price
//loop it to call it every 2 seconds, if a profit target is met, sell
async function dectective(){
   
    try {

        for(let i = 0; i < 100; i++){

            for(let j = 0; j < 100; j++){
                console.log(j)
                if(j == 3){
                    break
                }
            }
            console.log('i',i)
        }

    } catch(e) {
        console.log(e);
    }
}

dectective();