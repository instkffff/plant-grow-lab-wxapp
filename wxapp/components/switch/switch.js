import { emitter } from '../../utils/event.js'

const app = getApp()

function getIvalue(datapoint) {
    const dataIndex = app.globalData.dataIndex.PLANT_index[datapoint]
    const value = app.globalData.dataTable.PLANT[dataIndex[0]][dataIndex[1]]
    return value
}

Component({
    properties: {
        title: { type: String, value: '' },
        option1: { type: String, value: '' },
        option2: { type: String, value: '' },
        datapoint: { type: String, value: '' },
    },
    data: { isOn: false },

    lifetimes: {
        attached() {
            emitter.on(this.properties.datapoint, (data) => {

                if (data === '1') {
                    this.setData({ isOn: true })
                } else {
                    this.setData({ isOn: false })
                }
            })

            const status = getIvalue(this.properties.datapoint)

            if (status === '1') {
                this.setData({ isOn: true })
            } else {
                this.setData({ isOn: false })
            }
        },
        detached() {
            emitter.off(this.properties.datapoint)
        }
    },

    methods: {
        toggle() {
            const newIsOn = this.data.isOn
            handleToggle(newIsOn)
        }
    }
})

function handleToggle(isOn) {
    let data = '0'

    if (isOn === true ) {
        data = '0'
    } else {
        data = '1'
    }

    console.log(data)
    // 状态直接 publish 到 mqtt 测试用 emit
    emitter.emit('2', data)
}