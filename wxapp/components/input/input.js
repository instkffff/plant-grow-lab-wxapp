// input.js
import { emitter } from '../../utils/event.js'
import { settag } from '../../utils/tool/settag.js'
import { reqWrite } from '../../utils/mqttConfig.js'

import { getIvalue, getGroupTag, getTheme } from '../tool.js'

const app = getApp()

function getIconUrl(iconName) {
    return '/components/input/' + iconName + '.svg'
}

Component({
    properties: {
        title: {
            type: String,
            value: ''
        },
        value: {
            type: String,
            value: ''
        },
        iconName: {
            type: String,
            value: ''
        },
        datapoint: {
            type: String,
            value: ''
        },
        clampT: {
            type: String,
            value: ''
        },
        clampB: {
            type: String,
            value: ''
        },
        node: {
            type: String,
            value: ''
        },
    },

    data: {
        icon: ''
    },

    lifetimes: {
        attached() {

            const theme = getTheme(this.properties.node, this.properties.datapoint)
            
            emitter.on(theme, (data) => {
                this.setData({ value: data })
            })

            const name = this.properties.iconName
            this.setData({ icon: getIconUrl(name) })
            const value = getIvalue(this.properties.node, this.properties.datapoint)
            this.setData({ value: value })
        },
        detached() {

            const theme = getTheme(this.properties.node, this.properties.datapoint)

            emitter.off(theme)
        }
    },

    methods: {
        openModal() {
            const self = this
            wx.showModal({
                title: this.data.title,
                editable: true,
                placeholderText: '请输入',
                content: this.data.value,
                success(res) {
                    if (res.confirm) {
                        const newValue = Number(res.content)
                        if (newValue < self.properties.clampB) {
                            newValue = self.properties.clampB
                        }
                        if (newValue > self.properties.clampT) {
                            newValue = self.properties.clampT
                        }

                        // 实际改为 mqtt publish

                        const node = self.properties.node
                        const datapoint = self.properties.datapoint
                        const { group, tag } = getGroupTag(node, datapoint)
                        const msg = settag(node, group, tag, Number(newValue))

                        const mqttClient = app.globalData.mqttClient
                        mqttClient.publish(reqWrite, JSON.stringify(msg))
                    }
                }
            })
        }
    }
})