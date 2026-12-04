# Plant Grow Lab WxApp - Codebase Wiki

## 项目概述

微信小程序植物生长实验室，包含小程序端与 Node.js 后端认证服务。小程序通过 MQTT 实时采集和控制植物生长环境数据。

## 技术栈

- **小程序**: 微信原生小程序，Skyline 渲染引擎 + glass-easel 组件库
- **后端**: Node.js (ES Module)
- **MQTT 客户端**: `mqtt` v5.16.1 / 小程序内置 `utils/lib/mqtt.min.js`
- **协议**: WebSocket Secure (WSS)

## 目录结构

``` txt
├── wxapp/                     # 微信小程序端
│   ├── app.js / app.json / app.wxss
│   ├── project.config.json    # 开发者工具配置
│   ├── pages/                 # 7 个页面
│   │   ├── login/             # 登录页
│   │   ├── index/             # 首页（功能导航）
│   │   ├── light/             # 光照控制
│   │   ├── animal/            # 动物实验
│   │   ├── KLab/klab/         # 科创实验室
│   │   ├── MLab/mlab/         # 微生物实验室
│   │   └── PEnv/penv/         # 植物环境
│   ├── components/            # 6 个自定义组件
│   │   ├── group/             # 数据组容器
│   │   ├── input/             # 参数输入控件
│   │   ├── monitor/           # 监控显示
│   │   ├── nav/               # 导航栏
│   │   ├── picker/            # 选择器
│   │   └── switch/            # 开关控件
│   └── utils/                 # 工具模块
│       ├── mqttClient.js      # MQTT 客户端封装
│       ├── mqttConfig.js      # MQTT 配置
│       ├── event.js           # 事件总线 (mitt)
│       ├── data.js            # 数据表初始结构
│       ├── tagMap.js          # 标签映射
│       ├── tool/              # 工具函数
│       │   ├── login.js       # 登录逻辑
│       │   ├── readtag.js     # 读取标签
│       │   ├── settag.js      # 设置标签
│       │   └── uuid.js        # UUID 生成
│       └── lib/               # 第三方库
│           ├── mqtt.min.js
│           └── mitt.js
├── wxAuthServer.js            # MQTT 认证服务端（主入口）
├── authEditor.js              # HTTP API 管理服务器
├── authEditor.html            # 用户管理前端页面
├── config.js                  # MQTT 连接配置
├── userList.csv               # 用户数据（手机号,密码）
├── package.json               # 后端依赖
└── .gitignore
```

## 设计原理

### 架构模式

```mermaid
graph LR
    subgraph Client["小程序端"]
        A[微信小程序<br/>Skyline 渲染]
    end

    subgraph Cloud["云端"]
        B[EMQX Broker]
    end

    subgraph Backend["后端服务"]
        C[wxAuthServer.js<br/>MQTT 认证 + HTTP API]
        D[userList.csv<br/>用户凭据]
    end

    A <-->|MQTT WSS| B
    B -->|/auth → /auth/response| C
    C -.->|读取| D
```

- **MQTT 作为唯一数据通道**：小程序与后端设备之间通过 MQTT 主题通信，无 REST API 中间层
- **事件驱动**：使用 `mitt` 实现轻量级事件总线（`emitter`），解耦 MQTT 消息处理与 UI 更新
- **UUID 关联请求/响应**：写操作和读请求携带 UUID，响应中原样返回以匹配对应请求
- **全局数据表**：`globalData.dataTable` 维护所有节点/组/标签的当前值，页面直接读取

### MQTT 主题设计

| 主题 | 方向 | 说明 |
| ------ | ------ | ------ |
| `/neuron/control/write/req` | 小程序→Broker | 下发控制指令 |
| `/neuron/control/write/resp` | Broker→小程序 | 写操作确认 |
| `/neuron/control/read/req` | 小程序→Broker | 读取点位请求 |
| `/neuron/control/read/resp` | Broker→小程序 | 读取响应 |
| `/neuron/control` | Broker→小程序 | 主动推送数据 |
| `/auth` | 小程序→Broker | 认证请求 |
| `/auth/response` | Broker→小程序 | 认证结果 |

### 数据模型

- **Node（南向节点）**：物理设备分组，如 `PLANT`（植物培养架）、`ENVSYSTEM`（环境系统）、`ANIMAL`（动物实验）、`KLAB`（科创实验室）、`MLAB`（微生物实验室）
- **Group（组）**：节点下的逻辑分组，如 `PLANT` 下 12 个培养格（G11~G43），`ENVSYSTEM` 下有 `ENV` 和 `SETTING` 两组
- **Tag（标签）**：具体采集点或控制点，如温度 T、湿度 H、光照 RGBW 等

## 数据流向

### 认证流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant P as 小程序
    participant B as EMQX Broker
    participant S as wxAuthServer.js
    participant D as userList.csv

    U->>P: 输入手机号+密码
    P->>B: publish /auth { userPhone, password }
    B->>S: 转发消息
    S->>D: 查询凭据
    D-->>S: 返回结果
    S->>B: publish /auth/response { status }
    B->>P: 推送响应
    P->>P: handleMessage → handleAuthResponse
    alt 认证成功
        P->>P: emitter.emit('authSuccess')
        P->>P: 跳转首页
    else 认证失败
        P->>P: 显示错误信息
    end
```

### 数据采集流程（下行）

```mermaid
sequenceDiagram
    participant B as EMQX Broker
    participant H as handleMessage
    participant R as parseRespRead
    participant M as parseMain
    participant E as emitter (mitt)
    participant A as app.js
    participant D as globalData.dataTable
    participant UI as 页面组件

    B->>H: MQTT message (topic, payload)
    alt topic = /neuron/control/read/resp
        H->>R: parseRespRead(data)
        R->>R: uuidFindNode/uuidFindGroup 解析归属
        R->>R: indexQuery() 查找 tag 位置
        R->>E: emit('updateDataTable', msg)
    else topic = /neuron/control
        H->>M: parseMain(data)
        M->>E: emit('updateDataTable', msg)
    end

    A->>E: on('updateDataTable', callback)
    E-->>A: 触发回调
    A->>D: dataTable[node][group][name] = value
    D->>UI: this.data 绑定更新
```

### 控制指令流程（上行）

```mermaid
sequenceDiagram
    participant U as 用户
    participant C as 页面控件<br/>(switch/input/picker)
    participant S as settag()
    participant P as MQTT publish
    participant B as EMQX Broker
    participant Dev as 南向设备
    participant R as parseRespRead
    participant D as globalData.dataTable
    participant UI as UI 刷新

    U->>C: 操作控件
    C->>S: settag(node, group, tag, value)
    S->>P: publish /neuron/control/write/req<br/> { uuid, node, group, tag, value }
    P->>B: 推送消息
    B->>Dev: 转发至设备
    Dev->>B: 执行结果
    B->>R: publish /neuron/control/write/resp
    R->>R: 更新 dataTable
    R->>D: 同步数据
    D->>UI: UI 刷新
```

## 核心模块

### 小程序端

#### 全局状态 (`app.js`)

- 初始化 MQTT 客户端连接
- `globalData` 维护：用户信息、登录状态、数据表、Picker 选项
- 监听 `updateDataTable` 事件同步 MQTT 数据到 `dataTable`

#### 页面路由

| 页面 | 路径 | 说明 |
| ------ | ------ | ------ |
| 登录 | `pages/login/login` | 手机号+密码认证 |
| 首页 | `pages/index/index` | 功能入口导航 |
| 光照 | `pages/light/light` | 光照参数控制 |
| 动物 | `pages/animal/animal` | 动物实验管理 |
| 科创 | `pages/KLab/klab` | 科创实验室控制 |
| 微生物 | `pages/MLab/mlab` | 微生物实验室控制 |
| 植物环境 | `pages/PEnv/penv` | 植物环境监控 |

#### 自定义组件

| 组件 | 说明 |
| ------ | ------ |
| `group` | 数据组容器，展示一组监控/控制项 |
| `input` | 参数输入控件（支持光强、温度、湿度等图标） |
| `monitor` | 实时监控数据显示 |
| `nav` | 自定义导航栏 |
| `picker` | 区域选择器（培养架/房间） |
| `switch` | 开关控件 |

### 后端服务

#### 1. MQTT 认证 (`wxAuthServer.js`)

- 监听主题 `/auth`，接收 JSON 认证请求：`{ userPhone, password }`
- 验证 `userList.csv` 中的用户凭据
- 响应主题 `/auth/response`，返回 `{ status: "success" | "failed" }`

#### 2. HTTP 管理 API (`authEditor.js`)

| 端口 | 路由 | 方法 | 说明 |
| ------ | ------ | ------ | ------ |
| 8100 | `/list` | GET | 获取用户列表 |
| 8100 | `/add` | POST | 添加/更新用户 |
| 8100 | `/delete` | POST | 删除用户 |
| 8200 | `/` | GET | 前端页面 |

#### 3. 配置 (`config.js`)

导出 MQTT Broker 地址、认证凭据及主题名称。

## 数据格式

**userList.csv**:

``` csv
13012345678,123456
13112345678,123456
```
