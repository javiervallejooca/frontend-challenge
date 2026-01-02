import http from 'http';
import app from './server/app.js';

const server = http.createServer(app);
const PORT = 3001;

const startServer = () => {
    server.listen(PORT, () => {
        console.log(`API running on http://localhost:${PORT}`);
    });
}

startServer();

