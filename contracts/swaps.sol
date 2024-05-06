// SPDX-License-Identifier: GPL-3.0

pragma solidity ^0.8.4;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@uniswap/v2-periphery/contracts/interfaces/IUniswapV2Router02.sol";

contract swap {

    address public tokenAddress;
    IERC20 NappyToken;
    address LPTokens;
    IUniswapV2Router02 Router = IUniswapV2Router02(0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24);
    address private constant ROUTER = 0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D;
    address private constant WETH = 0x7A9Cb0ff0503f0b03c6484170a587c0359B19368;

    mapping(address => uint256)public ETHStored;

    event AddLiquidity(address indexed, uint256 amount, address indexed);
    event SwapTokens(address indexed, uint256 amount);
    event Withdraw(address indexed, uint256 amount);


    constructor(address _token){
        require(_token != address(0), "bilkul galat hai nai chalega");
        tokenAddress = _token;
        NappyToken = IERC20(_token); 
    }

    // important to receive ETH
    receive() external payable {}

    function swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline)
        external
        virtual
        override
        payable
        ensure(deadline)
        returns (uint[] memory amounts)
    {
        require(path[0] == WETH, 'UniswapV2Router: INVALID_PATH');
        amounts = UniswapV2Library.getAmountsOut(factory, msg.value, path);
        require(amounts[amounts.length - 1] >= amountOutMin, 'UniswapV2Router: INSUFFICIENT_OUTPUT_AMOUNT');
        IWETH(WETH).deposit{value: amounts[0]}();
        assert(IWETH(WETH).transfer(UniswapV2Library.pairFor(factory, path[0], path[1]), amounts[0]));
        _swap(amounts, path, to);
    }
    function swapTokensForExactETH(uint amountOut, uint amountInMax, address[] calldata path, address to, uint deadline)
        external
        virtual
        override
        ensure(deadline)
        returns (uint[] memory amounts)
    {
        require(path[path.length - 1] == WETH, 'UniswapV2Router: INVALID_PATH');
        amounts = UniswapV2Library.getAmountsIn(factory, amountOut, path);
        require(amounts[0] <= amountInMax, 'UniswapV2Router: EXCESSIVE_INPUT_AMOUNT');
        TransferHelper.safeTransferFrom(
            path[0], msg.sender, UniswapV2Library.pairFor(factory, path[0], path[1]), amounts[0]
        );
        _swap(amounts, path, address(this));
        IWETH(WETH).withdraw(amounts[amounts.length - 1]);
        TransferHelper.safeTransferETH(to, amounts[amounts.length - 1]);
    }
    /// @notice It will your token into ETH
    /// @dev We will use Router to swap the token.
    /// @param  _tokenAmount The number token you want swap.

    function swapTokensForETH(uint256 _tokenAmount) external {
          NappyToken.transferFrom(msg.sender, address(this), _tokenAmount);
          NappyToken.approve(ROUTER, _tokenAmount);

          address[] memory path = new address[](2);
            path[0] = address(NappyToken);
            path[1] = WETH;
       (uint256[] memory amounts) = Router.swapExactTokensForETH(_tokenAmount, 2, path, address(this), block.timestamp + 7777);
       ETHStored[msg.sender] += amounts[1];
       emit SwapTokens(msg.sender, _tokenAmount);
     }

    /// @notice It will use to withdraw your ETH.
    /// @dev It will wtihdraw all your ETH which is swap.
    /// @param  _amount the number of ETH you want to withdraw.

    function withdrawETH(uint256 _amount) external {
        require(ETHStored[msg.sender] >= _amount, 'kuch nai hai chalaja');
        ETHStored[msg.sender] -= _amount;
        payable(msg.sender).transfer(_amount);

        emit Withdraw(msg.sender, _amount);
    }
}