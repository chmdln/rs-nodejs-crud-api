import db from '../db.js';
import { parse } from 'node:url';
import { validate } from 'uuid';
import { isValidUserData } from './utils.js'

export async function handleUserRequest(req, res) {
  const url = parse(req.url, true);
  const method = req.method;
  const idMatch = url.pathname.match(/^\/api\/users\/([0-9a-fA-F-]+)$/);
  const userId = idMatch ? idMatch[1] : null;
  const pathname = url.pathname.replace(/\/$/, '');

  try {
    if (Object.keys(url.query).length > 0) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found', message: 'The requested URL does not exist' }));
        return;
    }
    if (idMatch) {
        if (!validate(userId)) {
            const err = new Error('Invalid user id');
            err.statusCode = 400;
            throw err;
        }
    }
    // GET all users
    if (pathname === '/api/users' && method === 'GET') {
        const users = await db.getAllUsers();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(users));
        return; 
    }
    // GET user by uuid
    else if (idMatch && method === 'GET') {
        const user = await db.getUserByUuid(idMatch[1]);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(user));
    } 
    // Create a new user
    else if (pathname === '/api/users' && method === 'POST') {
        let body = '';
        req.on('data', chunk => (body += chunk));
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);
                if (!isValidUserData(data)) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Invalid user data' }));
                    return;
                }

                const user = await db.createUser(data);
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(user));
            } catch (err) {
                res.writeHead(err.statusCode || 500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: err.message || 'Internal Server Error' }));
            }
        });
    }
    // Update a user data 
    else if (idMatch && method === 'PUT') {
        let body = '';
        req.on('data', chunk => (body += chunk));
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);
                
                if (!isValidUserData(data)) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ message: 'Invalid user data' }));
                    return;
                }

                const updatedUser = await db.updateUser(userId, data);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(updatedUser));

            } catch (err) {
                res.writeHead(err.statusCode || 500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: err.message || 'Internal Server Error' }));
            }
        });
    }
    // DELETE user by uuid 
    else if (idMatch && method === 'DELETE') {
        try {
            await db.deleteUser(userId);
            res.writeHead(204);
            res.end();
        } catch (err) {
            res.writeHead(err.statusCode || 500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: err.message || 'Internal Server Error' }));
        }
        
    }
    else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not Found', message: 'The requested URL does not exist' }));
    }
  } catch (err) {
    res.writeHead(err.statusCode || 500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: err.message || 'Internal Server Error' }));
  }
}