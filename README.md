# Base sniper


This is a conjuction of scripts that together complete a sniper bot, from monitoring addliquiditylcreate pool events in decentralize exanges like uniswap __so far we  only monitor uniswapV2router02 contract__

The following image will show the first part of the functionality, wish consis of requesting a node for the lates block, one we get the block we can use binary search to check all transaction objects of the block and find wish transaction are being send to __uniswapV2Router02__, decode the transaction call data to check if we have a new pair created, __assuming the pool is weth/token__
we download the token abi , and get the total supply, ticker symbol, owner.


### TODO
> in the get abi or another function, call the uniswapFactory to get the pool supply, and compare the amount of token in the pool with the total supply, wish is the first filter to a good buy.

(https://github.com//assets/spottingToken.jpeg)


*base deployment addresses
https://docs.uniswap.org/contracts/v3/reference/deployments
 
**dependecnies


-node
-alchemy sdk