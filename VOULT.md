Notice thier is some tokens that i can *buy* and *sell*, meaning the simulation works
but when im goint to sell them, it appears as i have 0 tokens. first i tough i was going crazy or their was a bug in my code, where it told me it bought something
and really didnt.

i note their is a function being called **claimGas(address,uint256)**
this function was being called in atleas 3 or 4 tokens that this happend.
this is the function selector *0x05bafd92* , if the simulaiton already takes the ones i can sell
out the window, and now i can spot this function in the byte coed, and know htis is a malitios one, ill take 2 big problems that hinder profitability.

now will ahve to tackle the rug of the tokens, tune down the bad actors that regularly rug, or find some type of average on the rugs