import { emitter } from '../../utils/event.js'

const app = getApp()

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
        value1: {
            type: String,
            value: ''
        },
        unit1: {
            type: String,
            value: ''
        },
        value2: {
            type: String,
            value: ''
        },
        unit2: {
            type: String,
            value: ''
        },
        datapoint1: {
            type: String,
            value: ''
        },
        datapoint2: {
            type: String,
            value: ''
        },
    },

    data: {
        value1: '',
        value2: '',
    },

    lifetimes: {
        attached() {
            this.setData({
                value1: getIvalue(this.properties.datapoint1),
                value2: getIvalue(this.properties.datapoint2),
            })
        }
    }
})