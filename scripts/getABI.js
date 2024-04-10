const axios = require('axios')
const { ethers } = require('ethers')
const fs = require("fs");

require('dotenv').config();

const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.KINGDINO_PK, provider);

//LOOK IN TO: for some reason the abi is save in the dir im calling the function
//@DEV currenlty this module is use to get the token abi to get symbol, total
const getAbi = async (address) => { 

    const url = `https://api.basescan.org/api?module=contract&action=getabi&address=${address}&apikey=${process.env.BASESCAN_API_KEY}`;
    try{

        let res = await axios.get(url);
        let abi = res.data.result;
        if (res.data.result == 'Contract source code not verified'){
            console.log('Contract source code not verified')
        }
        else {
            
            let contract = new ethers.Contract(address, abi , signer);
            let symbol = await contract.symbol();
            let totalSupply = await contract.totalSupply()
            //fs.writeFile(`${symbol}.json`, abi, (e) => {
                //if (e){
                   // console.error(e);
                //}
            //})
            //let info = { 'symbol': symbol, 'supply': totalSupply}
            //console.log(abi);
            return { 'ticker' : `${symbol}`, 'supply': totalSupply};

        }

    } catch(err){
        console.log(err);
    }
}
//getAbi('0xf18958b476de2be17ab6da8d1337408f538b10aa');
module.exports = { getAbi }