const app = getApp()

function request({ url, method = 'GET', data = {}, needAuth = true }) {
  return new Promise((resolve, reject) => {
    const headers = { 'Content-Type': 'application/json' }
    if (needAuth && app.globalData.token) {
      headers.Authorization = `Bearer ${app.globalData.token}`
    }

    wx.request({
      url: `${app.globalData.baseURL}${url}`,
      method,
      data,
      header: headers,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
          return
        }
        reject(res.data || { message: `请求失败(${res.statusCode})` })
      },
      fail: (error) => {
        reject(error)
      }
    })
  })
}

module.exports = {
  request
}
