/* 读 Tags
请求
通过发送 JSON 形式的请求到 MQTT 主题 /neuron/{node_name}/read/req，您可以读取一组点位数据。

请求体
读请求体由以下字段构成：

uuid : 唯一的标志，会在响应中原样返回用以区分对应的请求。
node : 某个南向节点名字。
group : 南向节点的某个组的名字。
以下为一个读请求样例：

{
    "uuid": "bca54fe7-a2b1-43e2-a4b4-1da715d28eab",
    "node": "modbus",
    "group": "grp"
} */

import { getUUID } from './uuid.js';
import { uuidAdd, uuidList, uuidRemove } from './uuidPool.js';

/* 
getUUID使用方法 

uuid = getUUID();
*/

function ReadReq(node, group) {
    const uuid = getUUID();
    uuidAdd(uuid, group, node);
    
    const msg = {
        uuid: uuid,
        node: node,
        group: group
    }

    return msg
}

export { ReadReq }
