// pages/login/login.js

import { emitter } from '../../utils/event.js';

Page({
    data: {
        username: '',
        password: ''
    },
    lifetimes: {
        attached() {
            emitter.on('auth', (data) => {
                console.log(data);
            });
        },
        detached() {
            emitter.off('auth');
        }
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
    }
})