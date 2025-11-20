App({
  onLaunch() {
    // Initialize storage if needed
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // Check if user has a plan, if not, maybe we should redirect (but in MP, index is first)
    // The index page will handle the redirection or state display
  },
  globalData: {
    userInfo: null
  }
})
