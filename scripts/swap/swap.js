
const { ethers, AbiCoder } = require('ethers');
const { defi } = require('../vars');
const { OP } = require('../rpcCall');
require('dotenv').config();

const op = new OP(process.env.BASE_RPC)
const UniversalRouter = '0x3fC91A3afd70395Cd496C647d5a6CC9D4B2b7FAD'; //base main

const UniswapV2RouterABI = require('../ABIs/universalRouter.json');
const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.WALLET0, provider);

async function swap(){

    const router = new ethers.Contract(
        UniversalRouter,
        UniswapV2RouterABI, // Replace with UniswapV2Router ABI
        signer
    );
 
    const AbiCoder = new ethers.AbiCoder();
    const weth = '0x4200000000000000000000000000000000000006';
    const tokenAddress = '0x6bedb5037519fe4a9ca96b240901e0165f62d756'; // Replace with the address of the token you want to receive
    const path = [weth, tokenAddress];
    const amountIn =  op.toHex(0007); // Amount of ETH to swap

    const amountOutMin = '10'; // Minimum amount of tokens to receive, actually calculate the real amount
    const deadline = Math.floor(Date.now() / 1000) + 60 * 1; // Deadline in 1 minutes
    
    //function execute(bytes calldata commands, bytes[] calldata inputs, uint256 deadline)
    const commands = '0x0b08';

    const callData = [AbiCoder.encode(['address','uint'],[UniversalRouter, amountIn]), AbiCoder.encode(['address','uint','uint','address[]','bool'],[signer.address, amountIn,amountOutMin,path,true])];
    
    // Call the execute function
    const tx = await router["execute(bytes,bytes[],uint256)"](commands,callData, deadline,{ value : ethers.parseUnits("0.002", "ether"), gasLimit : op.toHex(34608)});
    
    // Wait for transaction confirmation
    await tx.wait();
    console.log("Swap completed!",tx);
}
swap();