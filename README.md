# Base sniper


This is a conjuction of scripts that together complete a sniper bot, from monitoring addliquiditylcreate pool events in decentralize exanges like uniswap __so far we  only monitor uniswapV2router02 contract__

The following image will show the first part of the functionality, wish consis of requesting a node for the lates block, one we get the block we can use binary search to check all transaction objects of the block and find wish transaction are being send to __uniswapV2Router02__



*base deployment addresses
https://docs.uniswap.org/contracts/v3/reference/deployments
 
**dependecnies


-node
-alchemy sdk