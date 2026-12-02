// 使用 Set 来存储 UUID，保证唯一且查询效率高
const pool = new Set();

/**
 * 将 UUID 添加到池中
 * @param {string} uuid 
 */
function uuidAdd(uuid, group, node) {
    if (!uuid) return false;
    const key = {
        uuid: uuid,
        group: group,
        node: node,
    }
    pool.add(key);
    return true;
}

/**
 * 获取当前池中所有的 UUID 列表
 * @returns {string[]}
 */
function uuidList() {
    return Array.from(pool);
}

/**
 * 从池中移除指定的 UUID
 * @param {string} uuid 
 * @returns {boolean} 是否删除成功
 */
function uuidRemove(uuid) {
    for (const item of pool) {
        if (item.uuid === uuid) {
            pool.delete(item);
            return true;
        }
    }
    return false;
}

/**
 * 根据 UUID 查找对应的 group
 * @param {string} uuid
 * @returns {string|undefined} 找到的 group，未找到返回 undefined
 */
function uuidFindGroup(uuid) {
    for (const item of pool) {
        if (item.uuid === uuid) {
            return item.group;
        }
    }
    return undefined;
}

function uuidFindNode(uuid) {
    for (const item of pool) {
        if (item.uuid === uuid) {
            return item.node;
        }
    }
    return undefined;
}

export { uuidAdd, uuidList, uuidRemove, uuidFindGroup, uuidFindNode }