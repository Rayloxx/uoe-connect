const fs = require('fs');
const path = require('path');

const dbPath = path.join(process.cwd(), 'data', 'chats.json');
const dataDir = path.join(process.cwd(), 'data');

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

exports.handler = async function(event, context) {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, PUT'
    };

    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }

    try {
        if (!fs.existsSync(dbPath)) {
            fs.writeFileSync(dbPath, JSON.stringify({}, null, 2));
        }

        let chats = {};
        if (fs.existsSync(dbPath)) {
            const data = fs.readFileSync(dbPath, 'utf8');
            chats = JSON.parse(data);
        }

        if (event.httpMethod === 'GET') {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(chats)
            };
        }

        if (event.httpMethod === 'POST') {
            const { userId, targetUserId, message } = JSON.parse(event.body);
            const chatKey = [userId, targetUserId].sort().join('_');
            
            if (!chats[chatKey]) {
                chats[chatKey] = {
                    participants: [userId, targetUserId],
                    messages: []
                };
            }

            const newMessage = {
                id: Date.now().toString(),
                senderId: userId,
                text: message,
                timestamp: new Date().toISOString()
            };

            chats[chatKey].messages.push(newMessage);
            fs.writeFileSync(dbPath, JSON.stringify(chats, null, 2));

            return {
                statusCode: 201,
                headers,
                body: JSON.stringify(newMessage)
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