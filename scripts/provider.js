
const { ethers } = require("ethers");
require('dotenv').config();

class Provider {

    static instance = null;
    static signer = null;

    static getInstance(){
        if(!Provider.instance){
            Provider.instance = new Provider();
        }
        return Provider.instance;
    }
    constructor(){
        this.provider = new ethers.WebSocketProvider(process.env.BASE_ENDPOINT);
        this.signer = new ethers.Wallet(process.env.KING_DINO_PK, this.provider);
    }

    getProvider() {
        return this.provider;
    }

    getSigner(){
        return this.signer;
    }
}

module.exports = { Provider };