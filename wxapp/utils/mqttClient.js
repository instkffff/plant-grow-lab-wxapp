import { mqttBroker, reqWrite, respWrite, reqRead, respRead, main, authTopic, authResponseTopic, clientIdBase, getClientId, username, password } from './mqttConfig.js';

import mqtt from './lib/mqtt.min.js';

import { handleMessage } from './readParse.js';
import { initialization } from './initialization.js';


const topics = [reqWrite, respWrite, reqRead, respRead, main, authTopic, authResponseTopic];

function mqttInit() {

    const client = mqtt.connect(mqttBroker, {
        clientId: getClientId(clientIdBase),
        username: username,
        password: password,
        clean: true,
        reconnectPeriod: 5000,
        connectTimeout: 4000,
    });

    client.on('connect', () => {
        console.log('Connected to MQTT broker');
        client.subscribe(topics, (err) => {
            if (!err) {
                console.log(`Successfully subscribed to topics: ${topics.join(', ')}`);
                initialization(client);

            } else {
                console.error('Subscription error:', err);
            }
        });
    });

    client.on('message', (topic, payload) => {
        handleMessage(topic, payload);
        console.log(`Received message on topic ${topic}: ${payload.toString()}`);
    });

    client.on('error', (err) => {
        console.error('[MQTT] 连接错误:', err);
    });

    client.on('close', () => {
        console.log('[MQTT] 连接已关闭');
    });

    client.on('reconnect', () => {
        console.log('[MQTT] 正在重连...');
    });

    return client;
}

export { mqttInit }
