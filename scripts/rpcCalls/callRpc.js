const axios = require("axios");
require('dotenv').config();

class OP {

    methodNames = ["eth_blockNumber"];
    rpcMethod = {
        "id": 1,
        "jsonrpc": "2.0",
        "method": `${this.methodNames}`,
        headers: {
          "Content-Type": "application/json",
      }
    }

    constructor(endPoint){
        this.endPoint = endPoint;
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

        return block.transactions;//list of transactions of the mos =t res=cent block
    }

   
    async getTxByHash(txHash){// returns a transaction by passing the hash as agument
        let r = await this.call(["eth_getTransactionByHash", [txHash]]);
        return r.data.result; //returns transaction object
    }
}


async function callClass(){

    let intance = new OP(process.env.BASE_RPC);
    let ob = await intance.getBlockByHash('0x287023ede3e864725a0b8932f72b9a1ead9a4e1b4e78ae620aad2dd3b693e0cd');

    console.log(ob);
}

callClass();