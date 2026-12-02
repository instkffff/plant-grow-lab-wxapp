/**
 * 生成一个UUID (Universally Unique Identifier)
 * @returns {string} 返回一个随机生成的UUID字符串
 */
function getUUID() {
    // 普通随机数版本（非加密安全，但足够一般场景使用）
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;          // 0~15 的随机整数
        const v = c === 'x' ? r : (r & 0x3 | 0x8); // y 位固定为 8/9/a/b
        return v.toString(16);
    });
}

// console.log(getUUID());

export { getUUID }