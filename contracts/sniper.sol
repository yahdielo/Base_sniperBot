// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;
import{IERC20} from '../contracts/interfaces/IERC20.sol';
interface Simulator {
    function simulate(address token, uint256 amount)  external;
    function ethToTokensV2(address token,address receiver) payable external returns(uint[] memory amounts);
}
contract Sniper{
   
    address public immutable owner;
    Simulator public immutable sim;

    constructor(address simulatorAddress){
        owner = msg.sender;
        sim = new Simulator();
    }
    function simAddress() view returns(address){
        return address(sim);
    }
    function snipe(address token, address receiver) payable external returns(bool){
        if(owner == msg.sender) revert('not owner');
        uint256 amount = msg.value;
        bool result;
        //call simulation
        try  sim.simulate(token,amount){
        // Success
            } catch ( bytes memory reason) {
                assembly{
                    // Load of reason content
                    let reasonData := mload(add(reason, 0x20))
                    // Define the value to compare
                    let expected := 0x01 //true
                    // Compare the loaded reason data with the expected value
                    result := eq(reasonData, expected)
                }                
            }
        if(result == true){
            //actual swap happens
            sim.ethToTokensV2{value:msg.value}(token, msg.sender);
            return true;
        }else{
            //if he simulation fails return the eth back to the msg.sender
            (bool s, ) = msg.sender.call{value:msg.value}('');
            if(s != true) revert('tx failed');
            return false;
        }
    }
    function withdrawTokens(address token)external{
        if(msg.sender != owner) revert();
        uint256 balance = IERC20(token).balanceOf(address(this));
        bool s = IERC20(token).transfer(owner,balance);
        if(s != true) revert();
    }
    fallback() external payable{}
}