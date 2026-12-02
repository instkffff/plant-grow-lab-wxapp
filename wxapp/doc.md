# 开发文档备忘

## 数据流方案

- 组件通过 `datapoint` 属性来获取 `mittjs` 监听主题与 `mqtt` 主题。
- 初次加载时，从 **全局缓冲区** 获取状态值。
- app.js 中监听 `mqtt` 主题，当收到新状态时，更新全局缓冲区。
- 更新全局之后 `mittjs` 直接 `emit` 对应点位的状态值到组件。
- 组件卸载时，取消监听 `mittjs` 主题。
- 操作组件直接 `publish` 到 `mqtt` 主题。

``` json
api mqtt

{
  "userPhone": "PhoneNumber",
  "password": "Password"
}

res topic: /auth/response

{
  "status": "success" | "failed"
}


neuron mqtt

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

```