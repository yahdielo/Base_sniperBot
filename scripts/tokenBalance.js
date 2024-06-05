const { OP } = require('./rpcCall')
const rpc = new OP(process.env.BASE_RPC)


async function getTokenBalance(tokenAddress){

    const wallet = '0xb4d0bd19178EA860D5AefCdEfEab7fcFE9D8EF17';

    let tokenList = await rpc.getTokensList(wallet)
    console.log(tokenList)
    
    for(let i = 0; i < tokenList.length; i++){
        if(tokenAddress == tokenList[i].contractAddress){
            console.log('found it')
            return tokenList[i].tokenBalance //in hex, format with ethers
        }
    }

}

module.exports = { getTokenBalance }