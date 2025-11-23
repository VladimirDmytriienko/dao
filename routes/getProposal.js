const express = require('express');
const { ethers } = require('ethers');
const router = express.Router();

router.get('/', async (req, res) => {
    const infuraApiKey = process.env.INFURA;
    
    if (!infuraApiKey) {
        return res.json({ error: 'Infura API key not found' });
    }
    
    try {
        const provider = new ethers.JsonRpcProvider(`https://mainnet.infura.io/v3/${infuraApiKey}`);
        const blockNumber = await provider.getBlockNumber();
        res.json({ text: 'Proposal text here', infuraWorks: true, blockNumber });
    } catch (error) {
        res.json({ text: 'Proposal text here', infuraWorks: false, error: error.message });
    }
});

module.exports = router;

