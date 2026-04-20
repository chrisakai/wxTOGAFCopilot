// index.js
const statsUtils = require('../../utils/stats.js')

Page({
  data: {},

  onLoad() {
    statsUtils.initStats()
  },

  onShow() {
    statsUtils.initStats()
  },

  startLearn() {
    wx.switchTab({
      url: '/pages/ioadm/ioadm'
    })
  },

  switchTab(e) {
    const index = parseInt(e.currentTarget.dataset.index)
    const pages = [
      '/pages/ioadm/ioadm',
      '/pages/tech/tech',
      '/pages/exam/exam',
      '/pages/mine/mine'
    ]
    wx.switchTab({ url: pages[index] })
  }
})
