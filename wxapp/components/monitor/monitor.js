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
    },

    data: {
        value: '',
    },

    lifetimes: {
        attached() {
            const node = this.properties.node
            const datapoint = this.properties.datapoint
            
            this.setData({
                value: getIvalue(node, datapoint),
            })
            
            const theme = getTheme(node, datapoint)
            
            emitter.on(theme, (value) => {
                this.setData({
                    value: value,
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