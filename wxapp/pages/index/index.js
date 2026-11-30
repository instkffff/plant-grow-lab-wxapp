const app = getApp()

Page({
    data: {
        pressedId: ''
    },
    
    onTouchStart(e) {
        const id = e.currentTarget.id
        this.setData({ pressedId: id })
    },

    onTouchEnd(e) {
        const id = e.currentTarget.id
        if (this.data.pressedId === id) {
            this.setData({ pressedId: '' })
        }
        const url = e.currentTarget.dataset.url
        app.globalData.title = e.currentTarget.dataset.title
        app.globalData.pageID = e.currentTarget.dataset.pageid
        
        wx.navigateTo({ 
            url,
            success: () => console.log('跳转成功'),
            fail: (err) => console.error('跳转失败:', err)  // ③ 关键！
        })
    }
})