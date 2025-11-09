import http from 'node:http';
import dotenv from 'dotenv';
import { handleUserRequest } from './routes/user.js';

if (process.env.NODE_ENV !== 'prod') {
  dotenv.config();
}

const PORT = process.env.PORT || 4000;

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/api/users')) {
    handleUserRequest(req, res);
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Resource not found' }));
  }
});

server.listen(PORT, () => {
  if (process.env.NODE_ENV === 'dev') {
    console.log(`DEV Server running on http://localhost:${PORT}`);
  } else {
    console.log(`Server running on port ${PORT}`);
  }
});


