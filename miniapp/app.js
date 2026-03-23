App({
  globalData: {
    baseURL: 'http://127.0.0.1:8000',
    token: '',
    userInfo: null,
    currentTaskId: ''
  },

  onLaunch() {
    const token = wx.getStorageSync('ta_token') || ''
    const userInfo = wx.getStorageSync('ta_user') || null
    this.globalData.token = token
    this.globalData.userInfo = userInfo
  }
})
