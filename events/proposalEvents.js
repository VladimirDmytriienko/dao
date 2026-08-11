const { ethers } = require('ethers');
const daoABI = require('../abiDao.json');
const { inMemoryProposals } = require('../inMemoryProposals');
const { DAO_ADDRESS } = require('../utils/env');
const { createProvider } = require('../utils/provider');

function setupProposalEvents() {
    const provider = createProvider();

    if (!provider || !DAO_ADDRESS) {
        console.warn('Missing RPC or DAO_ADDRESS; subscriptions not started.');
        return;
    }

    const contract = new ethers.Contract(DAO_ADDRESS, daoABI, provider);

    console.log('Subscribing to DAO events on:', contract.target);

    // 1) ProposalCreated → додаємо нову пропозицію в масив
    contract.on('ProposalCreated', (id, creator, description) => {
        const proposalId = id.toString();

        inMemoryProposals.push({
            id: proposalId,
            description,
            creator,
            executed: false,
            votesFor: 0,
            votesAgainst: 0,
        });

        console.log('ProposalCreated:', { id: proposalId, description, creator });
    });

    // 2) Voted → оновлюємо голоси (якщо пропозиція знайдена)
    contract.on('Voted', (id, voter, support) => {
        const proposalId = id.toString();
        const proposal = inMemoryProposals.find((p) => p.id === proposalId);

        if (!proposal) {
            console.warn('Voted for unknown proposal:', proposalId);
            return;
        }

        if (support) {
            proposal.votesFor += 1;
        } else {
            proposal.votesAgainst += 1;
        }

        console.log('Voted:', { id: proposalId, support, voter });
    });

    // 3) ProposalExecuted → відмічаємо як виконану
    contract.on('ProposalExecuted', (id, executor) => {
        const proposalId = id.toString();
        const proposal = inMemoryProposals.find((p) => p.id === proposalId);

        if (!proposal) {
            console.warn('Executed unknown proposal:', proposalId);
            return;
        }

        proposal.executed = true;

        console.log('ProposalExecuted:', { id: proposalId, executor });
    });
}

module.exports = { setupProposalEvents };
