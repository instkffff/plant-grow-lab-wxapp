/* API
/list 获取用户列表
/add 添加用户 重复添加覆盖密码
/delete 删除用户
用户信息存在 userList.csv 中，格式为 userPhone,password
*/

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USER_LIST_PATH = path.join(__dirname, 'userList.csv');
const HTML_PATH = path.join(__dirname, 'authEditor.html');

const readUsers = () => {
    if (!fs.existsSync(USER_LIST_PATH)) return [];
    const content = fs.readFileSync(USER_LIST_PATH, 'utf-8').trim();
    if (!content) return [];
    return content.split('\n').map(line => {
        const [userPhone, password] = line.split(',');
        return { userPhone, password };
    });
};

const writeUsers = (users) => {
    fs.writeFileSync(USER_LIST_PATH, users.map(u => `${u.userPhone},${u.password}`).join('\n'), 'utf-8');
};

export const handleList = () => ({ success: true, data: readUsers() });

export const handleAdd = (payload) => {
    const { userPhone, password } = payload;
    if (!userPhone || !password) return { success: false, error: 'userPhone and password are required' };
    const users = readUsers();
    const index = users.findIndex(u => u.userPhone === userPhone);
    if (index !== -1) users[index].password = password;
    else users.push({ userPhone, password });
    writeUsers(users);
    return { success: true };
};

export const handleDelete = (payload) => {
    const { userPhone } = payload;
    if (!userPhone) return { success: false, error: 'userPhone is required' };
    const users = readUsers();
    const filtered = users.filter(u => u.userPhone !== userPhone);
    if (filtered.length === users.length) return { success: false, error: 'user not found' };
    writeUsers(filtered);
    return { success: true };
};

const getBody = (req) => new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
        try { resolve(JSON.parse(body)); } catch (e) { reject(e); }
    });
});

const cors = (res, type = 'json') => {
    res.setHeader('Content-Type', type === 'html' ? 'text/html; charset=utf-8' : 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
};

const server = http.createServer(async (req, res) => {
    cors(res);
    if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

    const route = new URL(req.url, `http://${req.headers.host}`).pathname;

    if (route === '/list' && req.method === 'GET') {
        res.writeHead(200); res.end(JSON.stringify(handleList()));
    } else if (route === '/add' && req.method === 'POST') {
        try { res.writeHead(200); res.end(JSON.stringify(handleAdd(await getBody(req)))); }
        catch { res.writeHead(400); res.end(JSON.stringify({ success: false, error: 'invalid JSON' })); }
    } else if (route === '/delete' && req.method === 'POST') {
        try { res.writeHead(200); res.end(JSON.stringify(handleDelete(await getBody(req)))); }
        catch { res.writeHead(400); res.end(JSON.stringify({ success: false, error: 'invalid JSON' })); }
    } else {
        res.writeHead(404); res.end(JSON.stringify({ error: 'not found' }));
    }
});

const fileServer = http.createServer((req, res) => {
    const route = new URL(req.url, `http://${req.headers.host}`).pathname;
    if (route === '/' || route === '/authEditor.html') {
        cors(res, 'html');
        res.writeHead(200);
        res.end(fs.readFileSync(HTML_PATH, 'utf-8'));
    } else {
        res.writeHead(404); res.end('Not Found');
    }
});

server.listen(8100, '0.0.0.0', () => console.log('API running at http://0.0.0.0:8100'));
fileServer.listen(8200, '0.0.0.0', () => console.log('Frontend running at http://0.0.0.0:8200'));

