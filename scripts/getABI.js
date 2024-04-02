const { providers } = require('@ethersproject/experimental/node_modules/ethers');
const axios = require('axios')
const { ethers } = require('ethers')

require('dotenv').config();

const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.KINGDINO_PK, provider);

const getAbi = async (address) => { //@TODO recieve address as param

    const url = `https://api.basescan.org/api?module=contract&action=getabi&address=${address}&apikey=${process.env.BASESCAN_API_KEY}`;
    try{

        let res = await axios.get(url);
        let abi = res.data.result;
        if (res.data.result == 'Contract source code not verified'){
            console.log('Contract source code not verified')
        }
        else {
          
            let contract = new ethers.Contract(address,abi , signer);
            let symbol = await contract.symbol();

            fs.writeFile(`${symbol}.json`, JSON.stringify(abi), (e) => {
                if (err){
                    console.error(e);
                }
                throw error;
            })
            console.log(`Token: ${symbol} abi added successfully`)

        }

    } catch(err){
        console.log(err);
    }


    // filter this 'Contract source code not verified' 
    // console.log(abi)
}
module.exports = { getAbi }