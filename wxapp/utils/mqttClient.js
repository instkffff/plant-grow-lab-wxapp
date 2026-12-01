import { mqttBroker, reqWrite, respWrite, reqRead, respRead, main, authTopic, authResponseTopic, clientIdBase, getClientId } from './mqttConfig.js';

/* api mqtt

{
  "userPhone": "PhoneNumber",
  "password": "Password"
}

res topic: /auth/response

{
  "status": "success" | "failed"
}
*/

/* neuron mqtt

respRead 消息示例

{
    "uuid": "f31d622b-278d-4071-a6f4-187f966efc20",
    "tags": [
        { "name": "ID", "value": 35 },
        { "name": "MODE", "value": 1 },
        { "name": "K", "value": 1 },
        { "name": "R", "value": 0 },
        { "name": "B", "value": 0 },
        { "name": "W", "value": 0 },
        { "name": "Y", "value": 2026 },
        { "name": "M", "value": 11 },
        { "name": "D", "value": 22 },
        { "name": "HH", "value": 17 },
        { "name": "MM", "value": 3 }
    ]
} 

main 消息示例
{ 
    "node": "开关", 
    "group": "switch1", 
    "timestamp": 1786618610441, 
    "values": { "k1": 1, "k2": 2, "k3": 3, "k4": 4, "k5": 5 }, 
    "errors": { }, 
    "metas": { } 
}

*/