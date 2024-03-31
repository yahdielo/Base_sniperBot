const { ethers } = require('ethers');
require('dotenv').config();


//const iface = new ethers.Interface(popoAbi);
//function execute(bytes calldata commands, bytes[] calldata inputs)

async function dataDecoder (name,txData) {

    const ABI = require(`./ABIs/${name}.json`);
    const iface = new ethers.Interface(ABI); 
    //data must be pass as an object
    let dt = {
        data: txData
    }
    //decoding data
    let decoded = iface.parseTransaction(dt);
    console.log(decoded);
}

module.exports = { dataDecoder };