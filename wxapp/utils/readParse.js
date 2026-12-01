import { mqttBroker, reqWrite, respWrite, reqRead, respRead, main, authTopic, authResponseTopic, clientIdBase, getClientId } from './mqttConfig.js';

import { uuidAdd, uuidList, uuidRemove, uuidFindGroup } from './tool/uuidPool.js';

import { SYSTEM, indexQuery } from './indexQuery.js';

import { emitter } from './event.js';

function handleMessage(topic, payload, userPhone) {
    const data = JSON.parse(payload.toString());

    if (topic === authResponseTopic) {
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
    const group = uuidFindGroup(data.uuid);
    uuidRemove(data.uuid);
    if (!group) {
        return;
    }
    for (const tag of data.tags) {
        handleTag(group, tag.name, tag.value);
    }
}

function parseMain(data) {
    uuidRemove(data.uuid);
    for (const [name, value] of Object.entries(data.values)) {
        if (!tagMap[name]) {
            continue;
        }
        handleTag(data.group, name, value);
    }
}

function handleAuthResponse(data, userPhone) {
    if (data.status === "success" && data.userPhone === userPhone) {
        console.log("auth success");
    } else {
        console.log("auth failed");
    }
}


function emitMessage(id, value) {
    emitter.emit(id, value);
}

export { handleMessage }


