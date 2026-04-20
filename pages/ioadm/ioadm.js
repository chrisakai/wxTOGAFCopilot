// ADM 输入输出页面逻辑
const ioadmData = require('../../utils/ioadm_data.js')
const statsUtils = require('../../utils/stats.js')

Page({
  data: {
    phases: [],
    currentPhase: 'preliminary'
  },

  onLoad() {
    this.setData({
      phases: ioadmData.phases
    })
    statsUtils.initStats()
  },

  togglePhase(e) {
    const phaseId = e.currentTarget.dataset.id
    this.setData({
      currentPhase: this.data.currentPhase === phaseId ? null : phaseId
    })
  },

  onItemTap(e) {
    const { category, id, name } = e.currentTarget.dataset
    // 记录查看
    statsUtils.recordView(category, id)
    
    // 显示详情
    wx.showModal({
      title: name,
      showCancel: false,
      confirmText: '知道了',
      confirmColor: '#0052D9'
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
