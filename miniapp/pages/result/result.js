const { getTaskResult } = require('../../utils/api')

Page({
  data: {
    taskId: '',
    loading: false,
    resultText: ''
  },

  onLoad(options) {
    const taskId = options.taskId || getApp().globalData.currentTaskId || ''
    this.setData({ taskId })
    if (taskId) {
      this.loadResult()
    }
  },

  async loadResult() {
    const { taskId } = this.data
    if (!taskId) return

    try {
      this.setData({ loading: true })
      const res = await getTaskResult(taskId)
      const resultData = res?.data?.result || res?.data || {}

      const markdown = resultData.final_report || resultData.report_content || resultData.summary || ''
      this.setData({
        resultText: markdown || JSON.stringify(resultData, null, 2)
      })
    } catch (error) {
      wx.showToast({
        title: error?.message || '获取结果失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  copyResult() {
    if (!this.data.resultText) return
    wx.setClipboardData({ data: this.data.resultText })
  }
})
