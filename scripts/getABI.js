const { providers } = require('@ethersproject/experimental/node_modules/ethers');
const axios = require('axios')
const { ethers, utils } = require('ethers')
const fs = require("fs");

require('dotenv').config();

const provider = new ethers.JsonRpcProvider(process.env.BASE_RPC);
const signer = new ethers.Wallet(process.env.KINGDINO_PK, provider);

const myTokens={
    '0': '0x0cb6e7d5c7130ab52f0308e8cf9bc3030d49466f',
    '1': '0x0f884a04d15a3cf4aecda7de0288c3a611326839',
    '2': '0x4200000000000000000000000000000000000006',
    '3': '0x4c674b318b27c4061fc94660922f504a4db6ae79',
    '4': '0x4d25e94291fe8dcfbfa572cbb2aaa7b755087c91',
    '5': '0x53b3129d421f104264503489182c54c87b440b4a',
    '6': '0x58c385854294f0347242cf2ec227122928cd5b23',
    '7': '0x6103c2b654b70c3379f750b629808da0b03a599e',
    '8': '0x771c602ead4037718e65c62becbb1bfd73ac5c2e',
    '9': '0x839c3457366a32159f35f5d652e14756b1aa53ca',
    '10': '0x83e7e958f6e637f203de1080a4256ded55e0fc77',
    '11': '0x91337a62fae969e2bcadeb5b86e6874ebc117286',
    '12': '0xb1bebb01047da7506a7d9635ce6b4f6e79828ee3',
    '13': '0xbd8aa20bb28df0ca87a93d47dc5acc3903b552a5',
    '14': '0xcfb8fc7eb320dc5d5a9544108a2af4cb0caae256',
    '15': '0xd5e842aaeaeab0e0b1999a311a35a689c7409788',
    '16': '0xe3086852a4b125803c815a158249ae468a3254ca',
    '17': '0xf6e932ca12afa26665dc4dde7e27be02a7c02e50',
    '18': '0xff6825c6d524448aa53d9afeef2a6e208d35ef09',
    '19': '0xff6f947d25f8c007507d5a7e0bb23a0de4e3129d'
  }
async function addAll(){
    for (let i = 0; i < 20; i++){
        await getAbi(myTokens[i]);
    }
}
const getAbi = async (address) => { //@TODO recieve address as param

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
            fs.writeFile(`${symbol}.json`, abi, (e) => {
                if (e){
                    console.error(e);
                }
            })
            console.log(`Token: ${symbol} abi added successfully`)
            console.log('total suplly is', ethers.formatUnits(totalSupply))

        }

    } catch(err){
        console.log(err);
    }


    // filter this 'Contract source code not verified' 
    // console.log(abi)
}
getAbi('0x58c385854294F0347242Cf2EC227122928cD5B23');
//module.exports = { getAbi }