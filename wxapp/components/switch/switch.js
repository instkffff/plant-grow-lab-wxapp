import { emitter } from '../../utils/event.js'
import { settag } from '../../utils/tool/settag.js'
import { reqWrite } from '../../utils/mqttConfig.js'

import { getIvalue, getGroupTag, getTheme } from '../tool.js'

const app = getApp()

function setIsOn(status) {
    return status === 1 ? { isOn: true } : { isOn: false }
}

Component({
    properties: {
        title: { type: String, value: '' },
        option1: { type: String, value: '' },
        option2: { type: String, value: '' },
        datapoint: { type: String, value: '' },
        node: { type: String, value: '' },
    },
    data: { isOn: false },

    lifetimes: {
        attached() {
            const theme = getTheme(this.properties.node, this.properties.datapoint)
            console.log(theme)

            emitter.on(theme, (data) => {
                console.log('switchbox', data)
                this.setData(setIsOn(data))
            })

            const status = getIvalue(this.properties.node, this.properties.datapoint)
            this.setData(setIsOn(status))
        },
        detached() {
            emitter.off(getTheme(this.properties.node, this.properties.datapoint))
        }
    },

    methods: {
        toggle() {
            handleToggle(this.data.isOn, this.properties.node, this.properties.datapoint)
        }
    }
})

function handleToggle(isOn, node, datapoint) {
    const data = isOn ? '0' : '1'

    console.log(data)
    // 状态直接 publish 到 mqtt 测试用 emit
    /* emitter.emit('2', data) */

    const { group, tag } = getGroupTag(node, datapoint)
    const mqttClient = app.globalData.mqttClient

    const msg = settag(node, group, tag, Number(data))

    mqttClient.publish(reqWrite, JSON.stringify(msg))
}