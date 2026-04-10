const express = require('express');

const app = express();
const PORT = 3003;

app.get('/', (request, response) => {
    response.json({
        message: 'Response from Backend Server 3',
        server: 'Backend Server 3',
        port: PORT
    });
});

app.get('/health', (request, response) => {
    response.status(200).json({
        status: 'healthy',
        server: 'Backend Server 3'
    });
});

app.listen(PORT, () => {
    console.log(`Backend Server 3 is running on http://localhost:${PORT}`);
});