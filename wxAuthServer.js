// mqtt api

import mqtt from 'mqtt';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { mqttBroker, authTopic, authResponseTopic, authClientId, authUsername, authPassword } from './config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const authFile = path.join(__dirname, 'userList.csv');

/* userList example

13012345678,123456
13112345678,123456
13212345678,123456

*/

/* api mqtt

{
  "userPhone": "PhoneNumber",
  "password": "Password"
}

res topic: /auth/response

{
  "status": "success" | "failed"
}

如果手机号和密码都正确，返回status为success，否则返回status为failed。

*/

// 读取用户列表
function loadUsers() {
    const content = fs.readFileSync(authFile, 'utf-8');
    const lines = content.trim().split('\n');
    const users = new Map();
    for (const line of lines) {
        const [phone, password] = line.split(',');
        if (phone && password) {
            users.set(phone.trim(), password.trim());
        }
    }
    return users;
}

const users = loadUsers();

// 连接 MQTT (WSS)
const client = mqtt.connect(mqttBroker, {
    clientId: authClientId,
    username: authUsername,
    password: authPassword,
    protocol: 'wss',
    rejectUnauthorized: false,
 });

client.on('connect', () => {
    console.log('Connected to MQTT broker');
    client.subscribe(authTopic, (err) => {
        if (err) {
            console.error('Subscribe error:', err);
        } else {
            console.log(`Subscribed to ${authTopic}`);
        }
    });
});

client.on('message', (topic, message) => {
    if (topic !== authTopic) return;

    try {
        const payload = JSON.parse(message.toString());
        const { userPhone, password } = payload;

        const res = {
            userPhone,
            status: (users.get(userPhone) === password) ? 'success' : 'failed',
        };

        client.publish(authResponseTopic, JSON.stringify(res));
    } catch (e) {
        console.error('Message parse error:', e.message);
        client.publish(authResponseTopic, JSON.stringify({ status: 'failed' }));
    }
});

client.on('error', (err) => {
    console.error('MQTT error:', err);
});

