const { rpcCall } = require('../rpcCall');
const { logBalance } = require('../Logs/balanceLog');

//@NOTE this module ask for the rpcCall getTokens wish retusn a big json object
// the data that we want is inside obj.data.result
// contains a key address : wallet address
// tokenBalances : { contractAddress : address, tokenBalance : 0xbalance} // multiple of this objects
async function tokenHoldings(){

  let obj = await rpcCall('getTokens');
  console.log(obj)
  console.log(obj.data.result)
  //logBalance(balance);
}
tokenHoldings();