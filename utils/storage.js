const STORAGE_KEYS = {
  PLAN: 'quit_plan',
  INTERVENTIONS: 'interventions',
  CHECKINS: 'checkins',
  BADGES: 'badges',
  USER_INFO: 'user_info'
};

const storage = {
  getPlan: () => {
    try {
      return wx.getStorageSync(STORAGE_KEYS.PLAN) || null;
    } catch (e) { return null; }
  },

  savePlan: (plan) => {
    try {
      wx.setStorageSync(STORAGE_KEYS.PLAN, plan);
      return true;
    } catch (e) { return false; }
  },

  getInterventions: () => {
    return wx.getStorageSync(STORAGE_KEYS.INTERVENTIONS) || [];
  },

  addIntervention: (record) => {
    const list = wx.getStorageSync(STORAGE_KEYS.INTERVENTIONS) || [];
    list.push(record);
    wx.setStorageSync(STORAGE_KEYS.INTERVENTIONS, list);
  },

  getCheckins: () => {
    return wx.getStorageSync(STORAGE_KEYS.CHECKINS) || [];
  },

  addCheckin: (record) => {
    const list = wx.getStorageSync(STORAGE_KEYS.CHECKINS) || [];
    list.push(record);
    wx.setStorageSync(STORAGE_KEYS.CHECKINS, list);
  },

  getBadges: () => {
    return wx.getStorageSync(STORAGE_KEYS.BADGES) || [];
  },

  addBadge: (badgeId) => {
    const list = wx.getStorageSync(STORAGE_KEYS.BADGES) || [];
    if (!list.includes(badgeId)) {
      list.push(badgeId);
      wx.setStorageSync(STORAGE_KEYS.BADGES, list);
    }
  },

  clearAll: () => {
    wx.clearStorageSync();
  }
};

module.exports = storage;
