const express = require('express');
const { ethers } = require('ethers');
const daoABI = require('../abiDao.json');
const { inMemoryProposals } = require('../inMemoryProposals');
const { DAO_ADDRESS } = require('../utils/env');
const { createProvider } = require('../utils/provider');
const router = express.Router();

router.get('/', async (req, res) => {
    const provider = createProvider();

    if (!provider) {
        return res.json({ error: 'RPC not configured. Set NEW_RPC_URL or INFURA.' });
    }

    if (!DAO_ADDRESS) {
        return res.json({ error: 'DAO address not configured (MYDAO).' });
    }

    try {
        const contract = new ethers.Contract(DAO_ADDRESS, daoABI, provider);
        console.log('DAO contract instance created with address:', contract.target);
        res.json({ proposals: inMemoryProposals });
    } catch (error) {
        res.json({ proposals: inMemoryProposals, infuraWorks: false, error: error.message });
    }
});

module.exports = router;
