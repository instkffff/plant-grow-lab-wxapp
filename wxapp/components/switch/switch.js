import { emitter } from '../../utils/event.js'
import { settag } from '../../utils/tool/settag.js'
import { reqWrite } from '../../utils/mqttConfig.js'

import { getIvalue, getGroupTag, getTheme } from '../tool.js'

const app = getApp()

function setIsOn(status) {
    return status ? { isOn: true } : { isOn: false }
}

Component({
    properties: {
        title: { type: String, value: '' },
        option1: { type: String, value: '' },
        option2: { type: String, value: '' },
        datapoint: { type: String, value: '' },
        node: { type: String, value: '' },
        option1Value: { type: String, value: '' },
        option2Value: { type: String, value: '' },
    },
    data: { isOn: false },

    lifetimes: {
        attached() {
            const theme = getTheme(this.properties.node, this.properties.datapoint)

            const option1Value = this.properties.option1Value
            const option2Value = this.properties.option2Value

            emitter.on(theme, (value) => {

                if (value === Number(option1Value)) {
                    this.setData(setIsOn(false))
                } else if (value === Number(option2Value)) {
                    this.setData(setIsOn(true))
                }
            })

            const value = getIvalue(this.properties.node, this.properties.datapoint)

            if (value === Number(option1Value)) {
                this.setData(setIsOn(false))
            } else if (value === Number(option2Value)) {
                this.setData(setIsOn(true))
            }

        },
        detached() {
            emitter.off(getTheme(this.properties.node, this.properties.datapoint))
        }
    },

    methods: {
        toggle() {
            handleToggle(this.data.isOn, this.properties.node, this.properties.datapoint, this.properties.option1Value, this.properties.option2Value)
        }
    }
})

function handleToggle(isOn, node, datapoint, option1Value, option2Value) {
    const data = isOn ? 0 : 1

    console.log(data)
    // 状态直接 publish 到 mqtt 测试用 emit
    /* emitter.emit('2', data) */

    const { group, tag } = getGroupTag(node, datapoint)
    const mqttClient = app.globalData.mqttClient

    let value = ''

    if (data === 0) {
        value = option1Value
    } else if (data === 1) {
        value = option2Value
    }

    const msg = settag(node, group, tag, Number(value))

    mqttClient.publish(reqWrite, JSON.stringify(msg))
}