const { submitAnalysis, getTaskStatus } = require('../../utils/api')

Page({
  data: {
    symbol: '',
    marketType: 'A股',
    taskId: '',
    statusText: '尚未提交任务',
    progress: 0,
    loading: false,
    polling: false,
    timer: null
  },

  onLoad() {
    const app = getApp()
    if (!app.globalData.token) {
      wx.redirectTo({ url: '/pages/login/login' })
      return
    }

    if (app.globalData.currentTaskId) {
      this.setData({ taskId: app.globalData.currentTaskId })
    }
  },

  onUnload() {
    this.stopPolling()
  },

  onSymbolInput(e) {
    this.setData({ symbol: e.detail.value.trim() })
  },

  onMarketChange(e) {
    this.setData({ marketType: e.detail.value })
  },

  async handleSubmit() {
    const { symbol, marketType } = this.data
    if (!symbol) {
      wx.showToast({ title: '请输入股票代码', icon: 'none' })
      return
    }

    try {
      this.setData({ loading: true })
      const res = await submitAnalysis(symbol, marketType)
      const taskId = res?.data?.task_id
      if (!taskId) {
        throw new Error(res?.message || '未返回 task_id')
      }

      const app = getApp()
      app.globalData.currentTaskId = taskId

      this.setData({
        taskId,
        statusText: '任务已提交，正在分析…',
        progress: 1
      })

      this.startPolling()
    } catch (error) {
      wx.showToast({
        title: error?.message || error?.detail || '提交失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  async queryTaskStatus() {
    const { taskId } = this.data
    if (!taskId) return

    try {
      const res = await getTaskStatus(taskId)
      const data = res?.data || {}
      const status = data.status || 'pending'
      const progress = data.progress || 0
      const message = data.message || '分析进行中'

      this.setData({
        statusText: `${status} - ${message}`,
        progress
      })

      if (status === 'completed') {
        this.stopPolling()
        wx.showToast({ title: '分析完成', icon: 'success' })
      }

      if (status === 'failed' || status === 'cancelled') {
        this.stopPolling()
      }
    } catch (error) {
      this.stopPolling()
      wx.showToast({
        title: error?.message || '状态查询失败',
        icon: 'none'
      })
    }
  },

  startPolling() {
    this.stopPolling()
    const timer = setInterval(() => this.queryTaskStatus(), 3000)
    this.setData({ timer, polling: true })
    this.queryTaskStatus()
  },

  stopPolling() {
    const { timer } = this.data
    if (timer) {
      clearInterval(timer)
    }
    this.setData({ timer: null, polling: false })
  },

  gotoResult() {
    const { taskId } = this.data
    if (!taskId) {
      wx.showToast({ title: '暂无任务', icon: 'none' })
      return
    }
    wx.navigateTo({ url: `/pages/result/result?taskId=${taskId}` })
  },

  logout() {
    const app = getApp()
    app.globalData.token = ''
    app.globalData.userInfo = null
    app.globalData.currentTaskId = ''
    wx.removeStorageSync('ta_token')
    wx.removeStorageSync('ta_user')
    wx.redirectTo({ url: '/pages/login/login' })
  }
})
