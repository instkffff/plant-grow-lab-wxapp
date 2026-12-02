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
        source: { type: String, value: '' }
    },
    data: {
        index: 0
    },
    lifetimes: {
        attached() {
            const array = app.globalData.pickerArray
            const ListArray = array[this.properties.source] || []
            this.setData({ array: ListArray })

            // 关键：首屏主动广播一次，让接收方初始化显隐
            emitter.emit('visible', 0)
        },
    },
    methods: {
        bindPickerChange(e) {
            const index = Number(e.detail.value)   // 统一 number
            console.log('visible', index)
            this.setData({ index })
            emitter.emit('visible', index)
        }
    }
})