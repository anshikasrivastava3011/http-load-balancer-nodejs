const express = require('express');

const app = express();
const PORT = 3001;

app.get('/', (request, response) => {
    response.json({
        message: 'Response from Backend Server 1',
        server: 'Backend Server 1',
        port: PORT
    });
});

app.get('/health', (request, response) => {
    response.status(200).json({
        status: 'healthy',
        server: 'Backend Server 1'
    });
});

app.listen(PORT, () => {
    console.log(`Backend Server 1 is running on http://localhost:${PORT}`);
});