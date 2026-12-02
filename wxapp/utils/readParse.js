import { mqttBroker, reqWrite, respWrite, reqRead, respRead, main, authTopic, authResponseTopic, clientIdBase, getClientId } from './mqttConfig.js';

import { uuidAdd, uuidList, uuidRemove, uuidFindGroup, uuidFindNode } from './tool/uuidPool.js';

import { SYSTEM, indexQuery } from './indexQuery.js';

import { emitter } from './event.js';

import { getPhoneNumber } from './phoneNumber.js';

function handleMessage(topic, payload) {
    const data = JSON.parse(payload.toString());

    if (topic === authResponseTopic) {
        const userPhone = getPhoneNumber();
        handleAuthResponse(data, userPhone);
        return;
    }

    if (topic === respRead) {
        parseRespRead(data);
        return;
    }

    if (topic === main) {
        parseMain(data);
        return;
    }
}

function parseRespRead(data) {
    const node = uuidFindNode(data.uuid);
    const group = uuidFindGroup(data.uuid);
    uuidRemove(data.uuid);
    if (!group) {
        return;
    }
    for (const tag of data.tags) {
        console.log(node, group, tag.name, tag.value);

        const msg = {
            node,
            group,
            name: tag.name,
            value: tag.value,
        }

        const id = indexQuery(node, group, tag.name)

        if (id === undefined) {
            return;
        }

        const sel = id - 1
        const theme = node + String(sel)

        console.log('theme', theme)

        emitter.emit('updateDataTable', msg);
        emitMessage(theme, tag.value);
    }
}

function parseMain(data) {
    uuidRemove(data.uuid);
    for (const [name, value] of Object.entries(data.values)) {
        console.log(data.node, data.group, name, value);

        const msg = {
            node: data.node,
            group: data.group,
            name,
            value,
        }

        const id = indexQuery(data.node, data.group, name)

        if (id === undefined) {
            return;
        }

        const sel = id - 1
        const theme = data.node + String(sel)

        console.log('theme', theme)

        emitter.emit('updateDataTable', msg);
        emitMessage(theme, value);
    }
}

function handleAuthResponse(data, userPhone) {
    if (data.status === "success" && data.userPhone === userPhone) {
        console.log("auth success");
        emitter.emit('authSuccess');
    } else {
        console.log("auth failed");
    }
}


function emitMessage(id, value) {
    emitter.emit(id, value);
}

export { handleMessage }