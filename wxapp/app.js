// app.js

import {
    PLANT, ENVSYSTEM, ANIMAL, KLAB, MLAB,
    PLANT_index, ENVSYSTEM_index, ANIMAL_index,
    KLAB_index, MLAB_index
} from './utils/data.js'

import { mqttInit, getMqttStatus, isMqttConnected } from './utils/mqttClient.js'
import { emitter } from './utils/event.js'

let reconnect = false;

App({
    onHide() {
        this.globalData.mqttClient.end(); // 可选：主动断开，避免后台残留
        this.globalData.mqttClient = null;
    },
    onShow() {
        if (this.globalData.mqttClient === null) {
            try {
                const client = mqttInit();
                this.globalData.mqttClient = client;
            } catch (e) {
                console.error('MQTT init failed:', e);
            }
        }
    },


    onLaunch() {
        /* const msg = {
            node,
            group,
            name: tag.name,
            value: tag.value,
        } */
        emitter.on('updateDataTable', (msg) => {
            this.globalData.dataTable[msg.node][msg.group][msg.name] = msg.value;
        })

        // 最后上线禁用 console.log
        // console.log = () => {};
    },
    globalData: {
        userPhone: '',
        login: 'false',
        mqttClient: null,
        pickerArray: {
            light: [
                '培养架一 | 一层', '培养架一 | 二层', '培养架一 | 三层',
                '培养架二 | 一层', '培养架二 | 二层', '培养架二 | 三层',
                '培养架三 | 一层', '培养架三 | 二层', '培养架三 | 三层',
                '培养架四 | 一层', '培养架四 | 二层', '培养架四 | 三层',
            ],
            klab: [
                '空调设置',
                '设备间1', '设备间2', '细胞间1', '细胞间2',
                '细胞间3', '细胞间4', '缓冲间',
            ],
            mlab: [
                '空调设置',
                '细胞间', '缓冲间',
            ],
        },
        dataTable: {
            PLANT,
            ENVSYSTEM,
            ANIMAL,
            KLAB,
            MLAB
        },
        dataIndex: {
            PLANT_index,
            ENVSYSTEM_index,
            ANIMAL_index,
            KLAB_index,
            MLAB_index
        }
    }
})