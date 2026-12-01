import { getUUID } from './uuid.js';

function settag(node, group, tag, value) {
    const msg = {
        uuid: getUUID(),
        node: node,
        group: group,
        tag: tag,
        value: value
    }
    return msg;
}

export { settag }
