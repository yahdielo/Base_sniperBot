# Base sniper


This is a conjuction of scripts that together complete a sniper bot, from monitoring addliquiditylcreate pool events in decentralize exanges like uniswap __so far we  only monitor uniswapV2router02 contract__

The following image will show the first part of the functionality, wish consis of requesting a node for the lates block, one we get the block we can use binary search to check all transaction objects of the block and find wish transaction are being send to __uniswapV2Router02__, decode the transaction call data to check if we have a new pair created, __assuming the pool is weth/token__
we download the token abi , and get the total supply, ticker symbol, owner.

## Breaking down add liquidity functions

> uniswap docs
- https://docs.uniswap.org/contracts/v2/reference/smart-contracts/router-02#addliquidityeth

### TODO
> in the get abi or another function, call the uniswapFactory to get the pool supply, and compare the amount of token in the pool with the total supply, wish is the first filter to a good buy.

![ flow chart](./assets/spottingToken.png)

*base deployment addresses
https://docs.uniswap.org/contracts/v3/reference/deployments
 
**dependencies
-node
-alchemy sdk


explore this tokens 0x2ac84b9e5f533ae2b00c3cbe0545cda55efc9b57

# nasty dumps

maybe is a function to see this minted token to dump, find the pattern
0x1c57b1e8efcd824fdc756c540ab53099e59ad316
0x97d78da53c55e6fce523c4254802d509156f9434
0xfd07fc7082ecac250db7c1bb8cd2f934b99e4949 

