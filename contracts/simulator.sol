// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import{IERC20} from '../contracts/interfaces/IERC20.sol';
import{IUniswapV2Router02} from './interfaces/IUniswapV2Router02.sol';
import{IUniswapV2Factory } from './interfaces/IUniswapV2Factory.sol';
import{IUniswapV2Callee} from './interfaces/IUniswapV2Callee.sol';
//https://github.com/ethers-io/ethers.js/discussions/2367
interface IUniswapV2Pair {
    function swap(
        uint256 amount0Out,
        uint256 amount1Out,
        address to,
        bytes calldata data
    ) external;
}

contract Simulator is IUniswapV2Callee  {

    address public owner;
    //ISwapRouter02 public immutable swapRouter02;

    IERC20 public immutable weth;
    IERC20 public immutable usdc;
    IUniswapV2Pair public immutable lender;
    IUniswapV2Factory public immutable factory;
    IUniswapV2Router02 public immutable routerV2;
    event Amounts(uint,uint);
   
    constructor(){
        owner = msg.sender;
        weth = IERC20(0x4200000000000000000000000000000000000006);
        usdc = IERC20(0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913);
        factory = IUniswapV2Factory(0x8909Dc15e40173Ff4699343b6eB8132c65e18eC6);
        routerV2 = IUniswapV2Router02(0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24);
        lender = IUniswapV2Pair(factory.getPair(address(usdc), address(weth)));
        //swapRouter02 = ISwapRouter02(0x2626664c2603336E57B271c5C0b26F421741e481);
    }
    /**
      simuate function will flash borrow from the weth/usdc v2pool
      
     */
    function simulate(address token, uint256 amount)  public {
        emit Amounts(amount,amount);
        // Need to pass some data to trigger uniswapV2Call
        bytes memory data = abi.encode(token,amount);

        // amount0Out is usdc, amount1Out is WETH
        lender.swap(amount, 0, address(this), data);
        
        /**
        uint256[] memory amounts = ethToTokensV2(token,address(this));
        emit Buy(true);
        tokensToTokensV2(token, address(weth), amounts[1]); */
        
    }
    /** */
   function ethToTokensV2(address token,address receiver) payable public returns(uint[] memory amounts) {
        if(msg.value == 0) revert('eth value can be 0');

        IERC20(address(weth)).approve(address(routerV2),msg.value);
        address[] memory path = new address[](2);
        path[0] = address(weth);
        path[1] = token;
        uint256 amountIn = msg.value;
        uint256[] memory amountOut = routerV2.getAmountsOut(amountIn,path);
        amounts = routerV2.swapExactETHForTokens{value: msg.value}(
            amountOut[1], 
            path,
            receiver, //Recipient of the output tokens.
            block.timestamp + 200
        );
    }
    function tokensToTokensV2(address token0, address token1, uint256 amountIn)  public returns(uint[] memory amounts){
        if(amountIn == 0) revert();
        //approve router to spend token
        IERC20(token0).approve(address(routerV2),
        IERC20(token0).balanceOf(address(this)));
            address[] memory path = new address[](2);
            path[0] = token0;
            path[1] = token1;

            uint256[] memory amountOut = routerV2.getAmountsOut(amountIn,path);
            uint deadline = block.timestamp + 100;
            routerV2.swapExactTokensForTokensSupportingFeeOnTransferTokens(
                amountIn ,
                amountOut[1],
                path,
                address(this),
                deadline
            );
    }
    
    function uniswapV2Call(
        address sender,
        uint256 amount0,
        uint256 amount1,
        bytes calldata data
    ) external {
        require(msg.sender == address(lender), "not pair");
        require(sender == address(this), "not sender");

        (address token,uint256 amount) =
            abi.decode(data, (address,uint256));
        

        //swap weth for tokens
        tokensToTokensV2(address(weth),token,amount);
        uint256 amountToSell = IERC20(token).balanceOf(address(this));
        //swap tokens back to weth
        tokensToTokensV2(token, address(weth), amountToSell); 
    
        uint256 tokenBalance = IERC20(token).balanceOf(address(this));
        uint256 wethBalance = weth.balanceOf(address(this));

        if(wethBalance > tokenBalance){
            assembly {
                let ptr := mload(0x40)
                mstore(ptr, 0x01)
                //revert with true value bytes
                revert(ptr, 32)
            }
        }else{
            assembly{
                //revert and return fasle value bytes
                let ptr := mload(0x40)
                mstore(ptr,0x00)
                revert(ptr, 32)
            }
        }
    }
    /**
     */
    function withdrawTokens(address token)external{
        if(msg.sender != owner) revert();
        uint256 balance = IERC20(token).balanceOf(address(this));
        bool s = IERC20(token).transfer(owner,balance);
        if(s != true) revert();
    }
    fallback() external payable{}
}

