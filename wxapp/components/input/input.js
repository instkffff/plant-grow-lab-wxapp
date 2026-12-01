// input.js
import { emitter } from '../../utils/event.js'

const app = getApp()

function getIconUrl(iconName) {
    return '/components/input/' + iconName + '.svg'
}

function getIvalue(datapoint) {
    const dataIndex = app.globalData.dataIndex.PLANT_index[datapoint]
    const value = app.globalData.dataTable.PLANT[dataIndex[0]][dataIndex[1]]
    return value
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
        }
    },

    data: {
        icon: ''
    },

    lifetimes: {
        attached() {
            emitter.on(this.properties.datapoint, (data) => {
                this.setData({ value: data })
            })

            const name = this.properties.iconName
            this.setData({ icon: getIconUrl(name) })
            const value = getIvalue(this.properties.datapoint)
            this.setData({ value: value })
        },
        detached() {
            emitter.off(this.properties.datapoint)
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
                        const newValue = res.content
                        if (newValue < self.properties.clampB) {
                            newValue = self.properties.clampB
                        }
                        if (newValue > self.properties.clampT) {
                            newValue = self.properties.clampT
                        }
                        // 实际改为 mqtt publish
                        self.setData({ value: newValue })
                    }
                }
            })
        }
    }
})