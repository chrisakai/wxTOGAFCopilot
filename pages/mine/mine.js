// 我的页面逻辑
const statsUtils = require('../../utils/stats.js')

Page({
  data: {
    stats: {
      todayCount: 0,
      categoryStats: {}
    },
    topItems: []
  },

  onShow() {
    this.loadStats()
  },

  onLoad() {
    statsUtils.initStats()
  },

  onShow() {
    this.loadStats()
  },

  loadStats() {
    const stats = statsUtils.getAllStats()
    this.setData({ stats })

    // 计算热门词条
    const itemStats = stats.itemStats || {}
    const itemList = Object.entries(itemStats).map(([id, count]) => {
      // 从ID判断分类
      let category = 'exam'
      if (id.startsWith('p') || id.startsWith('a') || id.startsWith('b') || 
          id.startsWith('c') || id.startsWith('d') || id.startsWith('e') ||
          id.startsWith('f') || id.startsWith('g') || id.startsWith('h')) {
        category = 'ioadm'
      } else if (id.startsWith('t')) {
        category = 'tech'
      }
      
      return { id, count, category, name: this.getItemName(id) }
    })

    // 按查看次数排序并取TOP10
    itemList.sort((a, b) => b.count - a.count)
    const topItems = itemList.slice(0, 10).map((item, index) => ({
      ...item,
      rank: index + 1
    }))

    this.setData({ topItems })
  },

  getItemName(id) {
    // 根据ID生成简要名称
    const prefixMap = {
      'p': '预备阶段',
      'a': 'A愿景',
      'b': 'B业务',
      'c': 'C信息系统',
      'd': 'D技术',
      'e': 'E机会',
      'f': 'F迁移',
      'g': 'G治理',
      'h': 'H变更',
      't': '技术方法',
      'k': '关键词',
      'm': '口诀',
      'c_': '易混点'
    }
    const prefix = id.charAt(0)
    const type = prefixMap[prefix] || '速记'
    return `${type} #${id}`
  },

  resetStats() {
    wx.showModal({
      title: '确认重置',
      content: '确定要清除所有统计数据吗？此操作不可恢复。',
      confirmColor: '#FF4D4F',
      success: (res) => {
        if (res.confirm) {
          statsUtils.resetStats()
          this.loadStats()
          wx.showToast({
            title: '已重置',
            icon: 'success'
          })
        }
      }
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
