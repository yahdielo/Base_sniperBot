
const { defi }= require('../vars');
const { ethers } = require('ethers')

const logEvents = (txObj) => {
    //**CALLDATA** addLiquidity
    //** addLiquidity(address,address,uint256,uint256,uint256,uint256,address,uint256) */
    //
    //**NOTE** 8bits == 8chars == 1byte 
    //@fix size arguments like addreses, uints ,bool are stored in 32bits == 64bytes spaces in the call data
    //@the function selector encoding is in the first 8 bit or byte1 of the calldata excluding 0x
    //@Addresses in ethereum are 40bits long wish you need to slice 24bits after selector
    //@ADDRESS Token1 - from character 34 + 40
    //@ADDRESS Token2 - from bit 98 to 138
    //slice the call data
    let select = txObj.input.slice(0,10);//first 8 bits excluding 0x
    let tokenA = txObj.input.slice(34, 74);
    let tokenB = txObj.input.slice(98, 138);
    let aAmount = BigInt('0x'+ txObj.input.slice(139, 202));
    let BAmount = BigInt( '0x'+txObj.input.slice(204, 204+62));

    if ('uniswapV2Router02'== defi['' + txObj.to]){

        console.log('\n===============================');
        console.log('====  ',defi['' + txObj.to], '  ====');

        if( defi.selectors['' + select]){

        console.log('====  ',defi.selectors['' + select], '       ====');
        console.log('=====================================================');
        console.log('TokenA:', '0x'+tokenA,'==');
        console.log('TokenB:', '0x'+tokenB,'==');
        console.log('=====================================================');
        console.log('AmountA:', ethers.formatUnits(aAmount), 'amountB:', ethers.formatUnits(BAmount));// need to work out where to put the coma
        } 
        else {
            console.log('unknown selector');
        }
    
    } else {
        console.log('brrrrrrrr')
    }
}
module.exports = { logEvents }