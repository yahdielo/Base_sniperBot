# maneger 

This directory is actually intended to work separate from the main part of scanning block transactions, spotting uniswap addLiquidity calls , filtering good trandes and making the actual buy adding it to the bag.

The idea of this part of the process is to monitor trades, meaning asking monitoring tokens in my wallet, asking the uniswap pool contract for the liquidity, making the liquidity math tokenA / tokenB = tokenPrice if profit target is met then dumping the token.

if not just hold the bag

> something to add is that if token is not doing anything i might want to arb between diferent uniswap pools of the same token, adding to the bag of tokens and makig some profit, just and idea