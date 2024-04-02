const sdk = require('api')('@alchemy-docs/v1.0#bxf2z8flt7gd4ha');

sdk.ethGetblocktransactioncountbynumberOptimism({
  id: 1,
  jsonrpc: '2.0',
  method: 'eth_getBlockTransactionCountByNumber',
  params: ['0xc0f6c6']
}, {apiKey: process.env.BASE_RPC})
  .then(({ data }) => console.log(data))
  .catch(err => console.error(err));