const app = getApp()

function getDataIndex(datapoint, node) {
    return app.globalData.dataIndex[node + '_index'][datapoint]
}

function getIvalue(datapoint, node) {
    const dataIndex = getDataIndex(datapoint, node)
    return app.globalData.dataTable[node][dataIndex[0]][dataIndex[1]]
}

function getGroupTag(datapoint, node) {
    const dataIndex = getDataIndex(datapoint, node)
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