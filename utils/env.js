require('dotenv').config();

const INFURA_API_KEY = process.env.INFURA;
const DAO_ADDRESS = process.env.MYDAO;
const NEW_RPC_URL = process.env.NEW_RPC_URL;
module.exports = {
    INFURA_API_KEY,
    DAO_ADDRESS,
    NEW_RPC_URL
};
