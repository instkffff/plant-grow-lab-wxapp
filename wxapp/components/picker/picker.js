import { emitter } from '../../utils/event.js'

const app = getApp()

/* 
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
} 
*/

Component({
    properties: {
        source: {
            type: String,
            value: ''
        }
    },
    data: {
        index: 0
    },
    lifetimes: {
        attached() {
            const array = app.globalData.pickerArray
            let ListArray = []
            ListArray = array[this.properties.source]
            this.setData({ array: ListArray })
        },
    },

    methods: {
        bindPickerChange(e) {
            this.setData({ index: e.detail.value })
            console.log(e.detail.value)
            emitter.emit(this.properties.source, e.detail.value)
        }
    }
})