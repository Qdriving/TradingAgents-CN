const { request } = require('./request')

function login(username, password) {
  return request({
    url: '/api/auth/login',
    method: 'POST',
    needAuth: false,
    data: { username, password }
  })
}

function submitAnalysis(symbol, marketType = 'A股') {
  return request({
    url: '/api/analysis/single',
    method: 'POST',
    data: {
      symbol,
      parameters: {
        market_type: marketType,
        research_depth: '标准',
        selected_analysts: ['market', 'fundamentals', 'news', 'social'],
        language: 'zh-CN'
      }
    }
  })
}

function getTaskStatus(taskId) {
  return request({
    url: `/api/analysis/tasks/${taskId}/status`
  })
}

function getTaskResult(taskId) {
  return request({
    url: `/api/analysis/tasks/${taskId}/result`
  })
}

module.exports = {
  login,
  submitAnalysis,
  getTaskStatus,
  getTaskResult
}
