//goerli
const DAI = '0x11fE4B6AE13d2a6055C8D9cF65c55bac32B5d844';
const popoTokenAddress = '0x654Ad4934C7644300dE1902bC321C7f1246E6E41';
const WETH = ' 0xB4FBF271143F4FBf7B91A5ded31805e42b2208d6';
const LPContract = '0x8Afc58cfB97658Df63664d943875549F43DDa59c';
const popoWethPOOLAddress= '0x4C252a0f78B801d8F7C5044BcC4b6b4FcB6b7562';
const wallt0 = '0x49f2f071B1Ac90eD1DB1426EA01cA4C145c45d48';

//BaseL2
const uniV3Factory = '0x33128a8fC17869897dcE68Ed026d694621f6FDfD';// only base
const uniswapV3Pool = '0xADE9BcD4b968EE26Bed102dd43A55f6A8c2416df';
const WETHBase = '0x4200000000000000000000000000000000000006';
const universalRouter = '0x3fC91A3afd70395Cd496C647d5a6CC9D4B2b7FAD'; //the one maneginf swaps actiively
const uniV2Router = '0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24'; //this contract is the onw being calles for token pools creation
const RouteProcessor4 = '0x0389879e0156033202C44BF784ac18fC02edeE4f';// contract for swapping on sushi
const mferPair = '0xb08a99ab559e5456907278727a3b0d968c0a313b';
//

const defi = {
    '0x3fc91a3afd70395cd496c647d5a6cc9d4b2b7fad' : 'universalRouter',//main contract for v2swaps
    '0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24' : 'uniswapV2Router02',//not same contracts
    '0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24' : 'uniswapV2Router02',//diferent versison - same abi works
    '0x8909Dc15e40173Ff4699343b6eB8132c65e18eC6' : 'UniswapV2Factory', // handles creations of pools uniV2

    uniV2Router : { 
        1 : '0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24',
        2 : '0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24',
        eventSig : {
            swapEvent : '0xd78ad95fa46c994b6551d0da85fc275fe613ce37657fb8d5e3d130840159d822',
            pairCreated : '0x0d3648bd0f6ba80134a33ba9275ac585d9d315f0ad8355cddefde31afa28d0e9',
        },
    },
    selectors : {
        '0xe8e33700' : 'addLiquidity',// erc20 /erc20
        '0xf305d719' : 'addLiquidityETH', //eth to WETH / token
        '0x02751cec' : 'removeLiquidityETH'      },
    tokens : { //currently have this tokens
        '0x4C674b318b27c4061Fc94660922f504a4db6AE79' : 'OZPC',
        '0x91337a62FaE969e2BcaDeb5B86E6874EbC117286' : 'wif (dogwithbluehat)',
        '0x0f884a04d15a3cf4aecda7de0288c3a611326839' : 'CJ',
        '0x58c385854294F0347242Cf2EC227122928cD5B23' : 'BaseParty'
    }
}

module.exports = { defi }