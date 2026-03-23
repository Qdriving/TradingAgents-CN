const { login } = require('../../utils/api')

Page({
  data: {
    baseURL: 'http://127.0.0.1:8000',
    username: '',
    password: '',
    loading: false
  },

  onLoad() {
    const app = getApp()
    this.setData({ baseURL: app.globalData.baseURL })

    if (app.globalData.token) {
      wx.redirectTo({ url: '/pages/analysis/analysis' })
    }
  },

  onBaseURLInput(e) {
    this.setData({ baseURL: e.detail.value.trim() })
  },

  onUsernameInput(e) {
    this.setData({ username: e.detail.value.trim() })
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value.trim() })
  },

  async handleLogin() {
    const { baseURL, username, password } = this.data

    if (!baseURL || !username || !password) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' })
      return
    }

    const app = getApp()
    app.globalData.baseURL = baseURL

    try {
      this.setData({ loading: true })
      const res = await login(username, password)
      const token = res?.data?.access_token
      const user = res?.data?.user

      if (!token) {
        throw new Error(res?.message || '登录返回缺少 token')
      }

      app.globalData.token = token
      app.globalData.userInfo = user || null
      wx.setStorageSync('ta_token', token)
      wx.setStorageSync('ta_user', user || null)

      wx.showToast({ title: '登录成功', icon: 'success' })
      wx.redirectTo({ url: '/pages/analysis/analysis' })
    } catch (error) {
      wx.showToast({
        title: error?.message || error?.detail || '登录失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  }
})
