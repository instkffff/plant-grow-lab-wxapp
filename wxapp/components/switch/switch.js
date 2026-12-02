import { emitter } from '../../utils/event.js'
import { settag } from '../../utils/tool/settag.js'
import { reqWrite } from '../../utils/mqttConfig.js'

const app = getApp()

function getIvalue(datapoint, node) {
    const dataIndex = app.globalData.dataIndex[node+'_index'][datapoint]
    const value = app.globalData.dataTable[node][dataIndex[0]][dataIndex[1]]
    return value
}

function getGroupTag(datapoint, node) {
    const dataIndex = app.globalData.dataIndex[node+'_index'][datapoint]
    const group = dataIndex[0]
    const tag = dataIndex[1]
    return { group, tag }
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

            const theme = this.properties.node + this.properties.datapoint
            console.log(theme)

            emitter.on(theme, (data) => {
                console.log('switchbox', data)
                
                if (data === 1) {
                    this.setData({ isOn: true })
                } else {
                    this.setData({ isOn: false })
                }
            })

            const status = getIvalue(this.properties.datapoint, this.properties.node)

            if (status === 1) {
                this.setData({ isOn: true })
            } else {
                this.setData({ isOn: false })
            }
        },
        detached() {

            const theme = this.properties.node + this.properties.datapoint

            emitter.off(theme)
        }
    },

    methods: {
        toggle() {
            const newIsOn = this.data.isOn
            const node = this.properties.node
            const datapoint = this.properties.datapoint
            handleToggle(newIsOn, node, datapoint)
        }
    }
})

function handleToggle(isOn, node, datapoint) {
    let data = '0'

    if (isOn === true ) {
        data = '0'
    } else {
        data = '1'
    }

    
    console.log(data)
    // 状态直接 publish 到 mqtt 测试用 emit
    /* emitter.emit('2', data) */

    const { group, tag } = getGroupTag(datapoint, node)
    const mqttClient = app.globalData.mqttClient

    const msg = settag(node, group, tag, Number(data))

    mqttClient.publish(reqWrite, JSON.stringify(msg))
}