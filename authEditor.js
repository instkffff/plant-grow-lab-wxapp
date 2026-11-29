/* API
/list 获取用户列表

/add 添加用户 重复添加覆盖密码
payload: {
  "userPhone": "PhoneNumber",
  "password": "Password"
}

/delete 删除用户
payload: {
  "userPhone": "PhoneNumber"
}

用户信息存在 userList 中，格式为 userPhone,password
*/

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const USER_LIST_PATH = path.join(__dirname, 'userList.csv');

const readUsers = () => {
    if (!fs.existsSync(USER_LIST_PATH)) {
        return [];
    }
    const content = fs.readFileSync(USER_LIST_PATH, 'utf-8').trim();
    if (!content) {
        return [];
    }
    return content.split('\n').map(line => {
        const [userPhone, password] = line.split(',');
        return { userPhone, password };
    });
};

const writeUsers = (users) => {
    const content = users.map(u => `${u.userPhone},${u.password}`).join('\n');
    fs.writeFileSync(USER_LIST_PATH, content, 'utf-8');
};

export const handleList = () => {
    const users = readUsers();
    return { success: true, data: users };
};

export const handleAdd = (payload) => {
    const { userPhone, password } = payload;
    if (!userPhone || !password) {
        return { success: false, error: 'userPhone and password are required' };
    }
    const users = readUsers();
    const index = users.findIndex(u => u.userPhone === userPhone);
    if (index !== -1) {
        users[index].password = password;
    } else {
        users.push({ userPhone, password });
    }
    writeUsers(users);
    return { success: true };
};

export const handleDelete = (payload) => {
    const { userPhone } = payload;
    if (!userPhone) {
        return { success: false, error: 'userPhone is required' };
    }
    const users = readUsers();
    const filtered = users.filter(u => u.userPhone !== userPhone);
    if (filtered.length === users.length) {
        return { success: false, error: 'user not found' };
    }
    writeUsers(filtered);
    return { success: true };
};

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const url = new URL(req.url, `http://${req.headers.host}`);
    const route = url.pathname;

    if (route === '/list' && req.method === 'GET') {
        const result = handleList();
        res.writeHead(200);
        res.end(JSON.stringify(result));
    } else if (route === '/add' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', () => {
            try {
                const payload = JSON.parse(body);
                const result = handleAdd(payload);
                res.writeHead(200);
                res.end(JSON.stringify(result));
            } catch (e) {
                res.writeHead(400);
                res.end(JSON.stringify({ success: false, error: 'invalid JSON' }));
            }
        });
    } else if (route === '/delete' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', () => {
            try {
                const payload = JSON.parse(body);
                const result = handleDelete(payload);
                res.writeHead(200);
                res.end(JSON.stringify(result));
            } catch (e) {
                res.writeHead(400);
                res.end(JSON.stringify({ success: false, error: 'invalid JSON' }));
            }
        });
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'not found' }));
    }
});

server.listen(8100, '0.0.0.0', () => {
    console.log('Server running at http://0.0.0.0:8100');
});

const HTML_PATH = path.join(__dirname, 'authEditor.html');

const fileServer = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const route = url.pathname;

    if (route === '/' || route === '/authEditor.html') {
        const content = fs.readFileSync(HTML_PATH, 'utf-8');
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(content);
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

fileServer.listen(8200, '0.0.0.0', () => {
    console.log('Frontend running at http://0.0.0.0:8200');
});

