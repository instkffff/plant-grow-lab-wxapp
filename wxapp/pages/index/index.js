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
    }
})