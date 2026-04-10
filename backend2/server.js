const express = require('express');

const app = express();
const PORT = 3002;

app.get('/', (request, response) => {
    response.json({
        message: 'Response from Backend Server 2',
        server: 'Backend Server 2',
        port: PORT
    });
});

app.get('/health', (request, response) => {
    response.status(200).json({
        status: 'healthy',
        server: 'Backend Server 2'
    });
});

app.listen(PORT, () => {
    console.log(`Backend Server 2 is running on http://localhost:${PORT}`);
});