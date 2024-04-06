const { rpcCall } = require('../rpcCalls/rpcCall');
const { logBalance } = require('../Logs/balanceLog');

//@NOTE this module ask for the rpcCall getTokens wish retusn a big json object
// the data that we want is inside obj.data.result
// contains a key address : wallet address
// tokenBalances : { contractAddress : address, tokenBalance : 0xbalance} // multiple
async function tokenHoldings(){
  let obj = await rpcCall('getTokens');

  //filter tokens with 0 balance
  let tokenList = obj.data.result.tokenBalances;
  for( let i = 0; i < tokenList.length; i++){

    if (parseInt(tokenList[i].tokenBalance) != 0){

      logBalance(tokenList[i]);
    }
  }
}
tokenHoldings();