import { emitter } from '../../utils/event.js'

Component({
    properties: {
        groupIndex: { type: Number, value: 0 }
    },
    data: {
        hidden: false
    },
    lifetimes: {
        attached() {
            // 兜底：首屏默认只显示 0 号，防止错过 picker 的 emit
            this.setData({ hidden: this.data.groupIndex !== 0 })

            this._handler = (index) => {
                this.setData({ hidden: this.data.groupIndex !== index })
            }
            emitter.on('visible', this._handler)
        },
        detached() {
            if (this._handler) {
                emitter.off('visible')
            }
        }
    }
})