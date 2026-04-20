// ADM 技术页面逻辑
const techData = require('../../utils/tech_data.js')
const statsUtils = require('../../utils/stats.js')

Page({
  data: {
    categories: [],
    currentCategory: 'general'
  },

  onLoad() {
    this.setData({
      categories: techData.categories
    })
    statsUtils.initStats()
  },

  toggleCategory(e) {
    const categoryId = e.currentTarget.dataset.id
    this.setData({
      currentCategory: this.data.currentCategory === categoryId ? null : categoryId
    })
  },

  onItemTap(e) {
    const { category, id, name } = e.currentTarget.dataset
    statsUtils.recordView(category, id)
    
    // 查找技术详情
    let detail = ''
    for (const cat of this.data.categories) {
      const tech = cat.items.find(item => item.id === id)
      if (tech) {
        detail = `定义: ${tech.definition}\n\n适用阶段: ${tech.applicable}\n\n关键词: ${tech.keywords.join(' / ')}`
        break
      }
    }
    
    wx.showModal({
      title: name,
      content: detail,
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
