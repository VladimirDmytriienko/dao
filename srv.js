require('dotenv').config();
const express = require("express");
const app = express();
const MYDAO = process.env.MYDAO;
app.use(express.json());
const { setupProposalEvents } = require('./events');
const proposalRouter = require('./routes/getProposal');
app.use('/proposals', proposalRouter);

app.get("/", (req, res) => {
    res.send("Hello from Express!");
});

const PORT = 3000;
app.listen(PORT, () => {
    setupProposalEvents();
    console.log(`Server running on http://localhost:${PORT}`);
});
