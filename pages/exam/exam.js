// 考试速记页面逻辑
const examData = require('../../utils/exam_data.js')
const statsUtils = require('../../utils/stats.js')

Page({
  data: {
    examData: null,
    currentModule: 'keywords',
    modules: [
      { id: 'keywords', name: '高频关键词' },
      { id: 'mnemonics', name: '速记口诀' },
      { id: 'comparisons', name: '易混点对照' },
      { id: 'iosummary', name: '输入输出表' }
    ]
  },

  onLoad() {
    this.setData({
      examData: examData
    })
    statsUtils.initStats()
  },

  switchModule(e) {
    const moduleId = e.currentTarget.dataset.id
    this.setData({
      currentModule: moduleId
    })
  },

  onItemTap(e) {
    const { category, id, name } = e.currentTarget.dataset
    statsUtils.recordView(category, id)
    
    let content = ''
    
    // 根据模块类型获取详情
    if (this.data.currentModule === 'keywords') {
      const item = this.data.examData.keywords.find(k => k.id === id)
      if (item) {
        content = `${item.definition}\n\n【重点】${item.highlight}`
      }
    } else if (this.data.currentModule === 'mnemonics') {
      const item = this.data.examData.mnemonics.find(m => m.id === id)
      if (item) {
        content = `${item.content}\n\n【解释】${item.explanation}`
      }
    } else if (this.data.currentModule === 'comparisons') {
      const item = this.data.examData.comparisons.find(c => c.id === id)
      if (item) {
        content = `${item.points.join('\n')}\n\n【考试提示】${item.examTip}`
      }
    }
    
    wx.showModal({
      title: name,
      content: content,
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
