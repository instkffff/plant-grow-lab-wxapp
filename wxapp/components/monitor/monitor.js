import { emitter } from '../../utils/event.js'

import { getIvalue, getGroupTag, getTheme } from '../tool.js'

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
        unit: {
            type: String,
            value: ''
        },
        datapoint: {
            type: String,
            value: ''
        },
        node: {
            type: String,
            value: ''
        },
        scale: {
            type: Number,
            value: 1
        },
    },

    data: {
        value: '',
    },

    lifetimes: {
        attached() {
            const node = this.properties.node
            const datapoint = this.properties.datapoint
            
            this.setData({
                value: getIvalue(node, datapoint) / this.properties.scale,
            })
            
            const theme = getTheme(node, datapoint)
            
            emitter.on(theme, (value) => {
                this.setData({
                    value: value / this.properties.scale,
                })
            })
        },
        detached() {

            const node = this.properties.node
            const datapoint = this.properties.datapoint
            
            const theme = getTheme(node, datapoint)
            
            emitter.off(theme)
        },
    }
})