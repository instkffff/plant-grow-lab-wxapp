Component({
    properties: {
        title: {
            type: String,
            value: ''
        }
    },
    data: {},
    methods: {
        onBack() {
            wx.navigateBack({
                delta: 1
            });
        }
    }
})