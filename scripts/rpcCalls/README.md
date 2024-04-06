# RPCCALLS

This read me wille xplain the logic of the rpczcalls, this aproach was taken because ethers.js didnt work with base rpcs enpoint, and i wasnt able to pool block data with ethers.

The main file of this direcory is the **rpcCall.js** wish uses axios to make remote precidure calls aka rpccalls.

the fact is that as i was building all the scripts to call blockchain info, i was writting the same thing all over and adding the actual method call to the scripts i was to messy, so i created the **rpcCall.js**  wish takes a argument as a string with is the method you want to call.

the actuall methods ar in the json file prcMethods with is a object with many object inside, the key being the name of the method and the value the actual method format to call to the rpc, this allowed me for cleaner code and recicle the actual function to make the post request to the end point.
> tho to further improve it i can make it a class with all the methods

__exmaple :__

this is the getBlockNumber.js
```
const { rpcCall } = require('./rpcCall');

async function getBlockNumber(){ //will return number of the most recent block

    let blockNumber = await rpcCall('getBlockNumber');
    return blockNumber.data.result; //returns block number as hex
}
```
the only import in the actual rpcCall.js and the getBlockNumber function dont take any argument,
but in the body we can see we pass getBlockNumber as a string with in the rpcCalls.js will look for the value of the getBlockNumber key and make the actual call to the enpoint

in the rpcCall.js we import the rpcCalls object from the rpcMethods.js

and we make a post request with axios, the function rpcCall takes a argument method, with and if statement we check the method / key actually exist and if it does we go ahaed and make the request and return the response.

__body of the rpcCall function__
```
async function rpcCall(method){

  try {

    if (rpcCalls[`${method}`]){ //check if the key is valid

      let response = await axios.post(url, rpcCalls[`${method}`])
      return response;

    }

    console.log('wrong method')

  } catch (e) {
    console.log(e);
  }
}
```

the getBlock transaction is a the same the only diferent is that the behavior of javascript, didt allowed me to import the object, and append to the value of params key insise the method.
so i dinamically add the params key with the values in a list format.

function body
```
const axios = require("axios");
const { rpcCalls } = require('./rpcMethods');

const url = process.env.BASE_RPC;

async function getBlockTxs(){
    try{

        let blockNumber = await getBlockNumber(); // will return the number of the most recent block
    
        rpcCalls.getBlockByNumber.params = [`${blockNumber}`, true]; //dynamically add the params list

        let block = await rpcCall('getBlockByNumber')
        // in block.data.result we find all the block info, hash, number, and transactions

        let txs = block.data.result.transactions;
        return txs;

    } catch(e){
        console.log(e);
    }
}
```

i took tshi aproach because alchemy rpcMethods dont have a getBlock method that retuns the lates block and everything in it, so i had to work around it by using the getBlockNumber methos wish retunrs the Number of the latest block and from there call the getBlockByNumber with allows me to get the full block by providing the specific numbor of the block that i want.