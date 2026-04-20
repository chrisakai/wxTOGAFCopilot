// 统计数据工具类
const STORAGE_KEY = 'togaf_stats'

// 初始化统计数据
function initStats() {
  const today = getToday()
  const stats = wx.getStorageSync(STORAGE_KEY) || {}
  
  if (!stats.lastDate || stats.lastDate !== today) {
    // 新的一天，重置今日统计
    stats.todayCount = 0
    stats.lastDate = today
    wx.setStorageSync(STORAGE_KEY, stats)
  }
}

// 获取今日查看次数
function getTodayCount() {
  const stats = wx.getStorageSync(STORAGE_KEY) || {}
  const today = getToday()
  
  if (stats.lastDate !== today) {
    return 0
  }
  return stats.todayCount || 0
}

// 获取分类累计查看次数
function getCategoryCount(category) {
  const stats = wx.getStorageSync(STORAGE_KEY) || {}
  return stats.categoryStats || {}
}

// 获取单个词条查看次数
function getItemCount(itemId) {
  const stats = wx.getStorageSync(STORAGE_KEY) || {}
  const itemStats = stats.itemStats || {}
  return itemStats[itemId] || 0
}

// 记录查看
function recordView(category, itemId) {
  const today = getToday()
  let stats = wx.getStorageSync(STORAGE_KEY) || {}
  
  // 检查是否新的一天
  if (stats.lastDate !== today) {
    stats.todayCount = 0
    stats.lastDate = today
  }
  
  // 更新今日统计
  stats.todayCount = (stats.todayCount || 0) + 1
  
  // 更新分类统计
  if (!stats.categoryStats) stats.categoryStats = {}
  stats.categoryStats[category] = (stats.categoryStats[category] || 0) + 1
  
  // 更新单个词条统计
  if (itemId) {
    if (!stats.itemStats) stats.itemStats = {}
    stats.itemStats[itemId] = (stats.itemStats[itemId] || 0) + 1
  }
  
  wx.setStorageSync(STORAGE_KEY, stats)
}

// 获取所有统计数据
function getAllStats() {
  const stats = wx.getStorageSync(STORAGE_KEY) || {}
  return {
    todayCount: stats.todayCount || 0,
    categoryStats: stats.categoryStats || {},
    itemStats: stats.itemStats || {},
    lastDate: stats.lastDate || ''
  }
}

// 获取当前日期字符串
function getToday() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

// 重置统计数据（可选功能）
function resetStats() {
  const today = getToday()
  const stats = {
    todayCount: 0,
    lastDate: today,
    categoryStats: {},
    itemStats: {}
  }
  wx.setStorageSync(STORAGE_KEY, stats)
}

module.exports = {
  initStats,
  getTodayCount,
  getCategoryCount,
  getItemCount,
  recordView,
  getAllStats,
  resetStats
}
