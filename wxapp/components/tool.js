const app = getApp()

function getDataIndex(node, datapoint) {
    return app.globalData.dataIndex[node + '_index'][datapoint]
}

function getIvalue(node, datapoint) {
    console.log(node, datapoint)
    const dataIndex = getDataIndex(node, datapoint)
    return app.globalData.dataTable[node][dataIndex[0]][dataIndex[1]]
}

function getGroupTag(node, datapoint) {
    const dataIndex = getDataIndex(node, datapoint)
    return { group: dataIndex[0], tag: dataIndex[1] }
}

function getTheme(node, datapoint) {
    return node + datapoint
}

export {
    getDataIndex,
    getIvalue,
    getGroupTag,
    getTheme
}