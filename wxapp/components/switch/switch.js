Component({
    properties: {
        title: { type: String, value: '' },
        options: { type: Array, value: [] },
        datapoint: { type: String, value: '' }
    },
    data: { isOn: false },
    methods: {
        toggle() {
            this.setData(
                { isOn: !this.data.isOn },
                () => {
                    console.log(this.data.isOn ? 1 : 0)
                    // 状态直接 publish 到 mqtt
                }
            )
            this.triggerEvent('change', { value: this.data.isOn })
        }
    }
})