const fs = require('fs');
const path = require('path');

const dbPath = path.join(process.cwd(), 'data', 'users.json');
const dataDir = path.join(process.cwd(), 'data');

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

exports.handler = async function(event, context) {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE'
    };

    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }

    try {
        // Initialize empty users array if it doesn't exist
        if (!fs.existsSync(dbPath)) {
            fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
        }

        let users = [];
        if (fs.existsSync(dbPath)) {
            const data = fs.readFileSync(dbPath, 'utf8');
            users = JSON.parse(data);
        }

        if (event.httpMethod === 'GET') {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(users)
            };
        }

        if (event.httpMethod === 'POST') {
            const userData = JSON.parse(event.body);
            
            // Check if user already exists
            const existingUser = users.find(u => u.email === userData.email);
            if (existingUser) {
                return {
                    statusCode: 409,
                    headers,
                    body: JSON.stringify({ error: 'User already exists' })
                };
            }

            const newUser = {
                ...userData,
                id: Date.now().toString(),
                createdAt: new Date().toISOString(),
                premium: false,
                paymentPending: false
            };

            users.push(newUser);
            fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));

            return {
                statusCode: 201,
                headers,
                body: JSON.stringify(newUser)
            };
        }

        if (event.httpMethod === 'PUT') {
            const updatedUser = JSON.parse(event.body);
            const index = users.findIndex(u => u.id === updatedUser.id);
            
            if (index !== -1) {
                users[index] = { ...users[index], ...updatedUser };
                fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
                
                return {
                    statusCode: 200,
                    headers,
                    body: JSON.stringify(users[index])
                };
            }
            
            return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'User not found' })
            };
        }

        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ error: 'Method not allowed' })
        };

    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message })
        };
    }
};