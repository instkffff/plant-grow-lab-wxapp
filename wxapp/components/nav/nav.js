Component({
    properties: {
        title: {
            type: String,
            value: getApp().globalData.title
        }
    },
    data: {},
    attached() {
        // 组件每次被创建都会执行,主动取最新全局标题
        const title = getApp().globalData.title || ''
        this.setData({ title })
    },
    methods: {
        onBack() {
            wx.navigateBack({
                delta: 1
            });
        }
    }
})