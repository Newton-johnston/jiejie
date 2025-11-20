// pages/plan/plan.js
const storage = require('../../utils/storage.js');

Page({

  /**
   * Page initial data
   */
  data: {
    startDate: new Date().toISOString().split('T')[0],
    mode: 'B', // Default to Reduction as per PRD recommendation
    dailyTarget: '',
    pricePerPack: ''
  },

  /**
   * Lifecycle function--Called when page load
   */
  onLoad(options) {
    const existingPlan = storage.getPlan();
    if (existingPlan) {
      this.setData({
        startDate: existingPlan.startDate,
        mode: existingPlan.mode,
        dailyTarget: existingPlan.dailyTarget,
        pricePerPack: existingPlan.pricePerPack
      });
    }
  },

  bindDateChange: function(e) {
    this.setData({
      startDate: e.detail.value
    })
  },

  radioChange: function(e) {
    this.setData({
      mode: e.detail.value
    })
  },

  bindTargetInput: function(e) {
    this.setData({
      dailyTarget: e.detail.value
    })
  },

  bindPriceInput: function(e) {
    this.setData({
      pricePerPack: e.detail.value
    })
  },

  savePlan: function() {
    if (!this.data.pricePerPack) {
      wx.showToast({
        title: '请输入烟价',
        icon: 'none'
      });
      return;
    }

    if (this.data.mode === 'B' && !this.data.dailyTarget) {
        wx.showToast({
          title: '请输入每日目标',
          icon: 'none'
        });
        return;
    }

    const plan = {
      startDate: this.data.startDate,
      mode: this.data.mode,
      dailyTarget: parseInt(this.data.dailyTarget) || 0,
      pricePerPack: parseFloat(this.data.pricePerPack),
      created: new Date().getTime()
    };

    if (storage.savePlan(plan)) {
      wx.showToast({
        title: '计划已保存',
        icon: 'success',
        duration: 2000,
        success: () => {
            // Navigate back to dashboard
            wx.switchTab({
              url: '/pages/index/index'
            });
        }
      });
    } else {
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    }
  }
})
