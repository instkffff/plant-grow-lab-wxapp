// pages/login/login.js

import { emitter } from '../../utils/event.js';
import { authTopic } from '../../utils/mqttConfig.js';
import { phoneNumber } from '../../utils/phoneNumber.js';
import { login } from '../../utils/tool/loginmsg.js';


const app = getApp();

Page({
    data: {
        username: '',
        password: ''
    },

    onReady() {
        emitter.on('authSuccess', () => {
            app.globalData.login = 'true';
            console.log('登录成功');
            wx.navigateTo({
                url: '../index/index',
                success: () => console.log('跳转成功'),
                fail: (err) => console.error('跳转失败:', err)  // ③ 关键！
            })
        })
    },
    onUnload() {
        emitter.off('authSuccess');
    },


    onUsernameInput(e) {
        this.setData({ username: e.detail.value });
    },
    onPasswordInput(e) {
        this.setData({ password: e.detail.value });
    },
    onLogin() {
        console.log('手机号:', this.data.username);
        console.log('密码:', this.data.password);
        const client = app.globalData.mqttClient;

        /* {
            "userPhone": "PhoneNumber",
            "password": "Password"
        } */

        const msg = login(this.data.username, this.data.password);

        app.globalData.userPhone = this.data.username;
        phoneNumber.phoneNumber = this.data.username;

        try {
            client.publish(authTopic, JSON.stringify(msg));
        } catch (e) {
            console.error('MQTT publish failed:', e);
        }
    }
})