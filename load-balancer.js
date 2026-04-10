const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 8000;

const backendServers = [
    { name: 'Backend Server 1', url: 'http://localhost:3001', isHealthy: true },
    { name: 'Backend Server 2', url: 'http://localhost:3002', isHealthy: true },
    { name: 'Backend Server 3', url: 'http://localhost:3003', isHealthy: true }
];

let currentServerIndex = 0;

async function checkHealthOfServers() {
    console.log('\nChecking backend server health...\n');

    for (let i = 0; i < backendServers.length; i++) {
        try {
            await axios.get(`${backendServers[i].url}/health`);
            backendServers[i].isHealthy = true;
        } catch (error) {
            backendServers[i].isHealthy = false;
        }
    }

    for (let i = 0; i < backendServers.length; i++) {
        console.log(
            `${backendServers[i].name} (${backendServers[i].url}) -> ${
                backendServers[i].isHealthy ? 'Healthy' : 'Unhealthy'
            }`
        );
    }
}

function getNextHealthyServer() {
    const totalServers = backendServers.length;
    let checkedServers = 0;

    while (checkedServers < totalServers) {
        const selectedServer = backendServers[currentServerIndex];
        currentServerIndex = (currentServerIndex + 1) % totalServers;

        if (selectedServer.isHealthy) {
            return selectedServer;
        }

        checkedServers++;
    }

    return null;
}

app.get('/', async (request, response) => {
    const selectedServer = getNextHealthyServer();

    if (!selectedServer) {
        return response.status(503).json({
            error: 'No backend servers are currently available'
        });
    }

    try {
        console.log(`Incoming request received. Forwarding to ${selectedServer.name}`);

        const backendResponse = await axios.get(selectedServer.url);

        response.json({
            message: 'Request successfully processed through load balancer',
            forwardedTo: selectedServer.name,
            backendUrl: selectedServer.url,
            backendResponse: backendResponse.data
        });
    } catch (error) {
        response.status(500).json({
            error: 'Error while forwarding request to backend server'
        });
    }
});

app.get('/status', (request, response) => {
    response.json({
        loadBalancer: 'running',
        backendServers: backendServers
    });
});

setInterval(checkHealthOfServers, 5000);

app.listen(PORT, () => {
    console.log(`Load Balancer is running on http://localhost:${PORT}`);
    checkHealthOfServers();
});