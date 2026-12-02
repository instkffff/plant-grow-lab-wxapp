import { reqRead, systemList } from './mqttConfig.js';
import { ReadReq } from './tool/readtag.js';


function publish(req, label, client) {
    client.publish(reqRead, JSON.stringify(req), { qos: 1 }, (err) => {
        if (err) console.error(`[MQTT] 读请求 ${label} 发送失败:`, err);
        else console.log(`[MQTT] 读请求 ${label} 已发送:`, req);
    });
}

function light(client) {
    for (let i = 0; i < systemList.length; i++) {
        const system = systemList[i];
        const req = ReadReq('PLANT', system);
        publish(req, system, client);
    }
}

function envsystem(client) {
    publish(ReadReq('ENVSYSTEM', 'ENV'), 'ENV', client);
    publish(ReadReq('ENVSYSTEM', 'SETTING'), 'SETTING', client);
}

function animal(client) {
    publish(ReadReq('ANIMAL', 'AC'), 'AC', client);
    publish(ReadReq('ANIMAL', 'ENV'), 'ENV', client);
}

function klab(client) {
    publish(ReadReq('KLAB', 'AC'), 'AC', client);
    publish(ReadReq('KLAB', 'ENV'), 'ENV', client);
    publish(ReadReq('KLAB', 'DUST'), 'DUST', client);
    publish(ReadReq('KLAB', 'PRESSURE'), 'PRESSURE', client);
}

function mlab(client) {
    publish(ReadReq('MLAB', 'AC'), 'AC', client);
    publish(ReadReq('MLAB', 'ENV'), 'ENV', client);
    publish(ReadReq('MLAB', 'DUST'), 'DUST', client);
    publish(ReadReq('MLAB', 'PRESSURE'), 'PRESSURE', client);
}

function initialization(client) {
    light(client);
    envsystem(client);
    animal(client);
    klab(client);
    mlab(client);
}

export { initialization };