const { ethers } = require('ethers');
const { INFURA_API_KEY, NEW_RPC_URL } = require('./env');

function createProvider() {
    if (NEW_RPC_URL) {
        return new ethers.JsonRpcProvider(NEW_RPC_URL);
    }

    if (INFURA_API_KEY) {
        return new ethers.JsonRpcProvider(`https://mainnet.infura.io/v3/${INFURA_API_KEY}`);
    }

    return null;
}

module.exports = { createProvider };
