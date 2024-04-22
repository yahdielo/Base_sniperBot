const axios = require("axios");
const { defi } = require('./vars');


class OP {

    //Body of rpc request with axios
    methodNames = [];
    rpcMethod = {
        "id": 1,
        "jsonrpc": "2.0",
        "method": `${this.methodNames}`,
        headers: {
          "Content-Type": "application/json",
      }
    }

    constructor(endPoint){// rpovider endpoint 

        this.endPoint = endPoint;//example: https://base-mainnet.g.alchemy.com/v2/{apikey}
    }

    async call(_method){

        this.rpcMethod.method = _method;

        if(_method[1]){
            this.rpcMethod.method = _method[0];
            this.rpcMethod.params = _method[1];
        }
        else{
            this.rpcMethod.method =_method[0];
        }

        let response = await axios.post(this.endPoint, this.rpcMethod);
        return response
    }

    async getBlockNumber(){  
        //get the most recent block Number in hex
        let r = await this.call(["eth_blockNumber"]);
        return r.data.result;
    }

    async getBlockByNumber(number){  
        //get the most recent block Number in hex
        let r = await this.call(["eth_getBlockByNumber", [number, true]]);
        return r.data.result; //retuns the block
    }
    async getBlockByHash(blockHash){  
        //get the most recent block Number in hex
        let r = await this.call(["eth_getBlockByHash", [blockHash, true]]);
        return r.data.result; //retuns the block
    }

    async getBlockTxs(){ //this will return the recent block transactions
        //by calling this method striagh you get the transaction of the most recnt block
        let number = await this.getBlockNumber();
        let block = await this.getBlockByNumber(number);

        return block.transactions;//list of transactions of the most rescent block
    }

   
    async getTxByHash(txHash){// returns a transaction by passing the hash as agument
        let r = await this.call(["eth_getTransactionByHash", [txHash]]);
        return r.data.result; //returns transaction object
    }
    
    async getTokens(walletAddress){// get all ERC own by wallet
        let r = await this.call(["alchemy_getTokenBalances", [walletAddress]]);
    
        let tokens = r.data.result.tokenBalances;
        let list = [];

        for(let i = 0; i < tokens.length; i++){
            if(parseInt(tokens[i].tokenBalance) != 0){
                list.push(tokens[i])
            }
        }
        return list; //returns list of tokens
    }

    async getWalletEthTxHistory(address){
        //
        let bNumber =  parseInt(await this.getBlockNumber()) - 300
        let r = await this.call(["alchemy_getAssetTransfers", [{'fromBlock': '0x0', 
                                    'toAddress': address, 
                                    category: ["external"]}]]);
        return r.data.result.transfers

    }

    async badActor(txObj){ /**not work yet */
        //the idea is to get atleast 1 day woth of blocks  around  50k blocks 
        //and scan for liquidity salmonela patten on the token deployer

        /** this is the pattern we want to look for, add then remove */
        //'0x02751cec' : 'removeLiquidityETH'
        //'0xf305d719' : 'addLiquidityETH' 
        /** as we scan the block from back to resent we get the real sequence of the executions */

        //get the block number and create a list in acending order of blockNumber - 50k
        //and call getBlock by number and scan transaction with
        // from: deployer to: uniswapV2

        let count = 0; //count the add and remove liquidity, if it get to 4 is a bad actor
        let deployer = txObj.from;

        let start = parseInt(txObj.blockNumber) - 325;

        
        for (let i = start; i < txObj.blockNumber; i++){
            console.log('blockNumber: ',i);

            let r = await this.call(["eth_getBlockByNumber", [this.toHex(i), true]]);

            let txList = r.data.result.transactions; //list of transaction of taht block
            console.log('tx length',txList.length)

            for(let j = 0; j < txList.length; j++){// iterate in btransaction list
                if('uniswapV2Router02' == defi['' + txList[j].to] && txList[j].from == deployer){
                    let funcSelector = txList[j].input.slice(0, 10);
                    if('addLiquidityETH' == defi.selectors['' + funcSelector] || 'removeLiquidityETH' == defi.selectors['' + funcSelector]){
                        count ++;

                        if ( count ==  4){
                            return count;
                        }

                    }

                }

            }
        }
    }

    toHex(number){//convert in to hex

        return number.toString(16);
    }
}

module.exports = { OP }