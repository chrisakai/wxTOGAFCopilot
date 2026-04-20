// app.js
const statsUtils = require('./utils/stats.js')

App({
  onLaunch() {
    // 初始化统计数据
    statsUtils.initStats()
  },
  globalData: {
    statsUtils: statsUtils
  }
})
