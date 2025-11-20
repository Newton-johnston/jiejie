// pages/history/history.js
const storage = require('../../utils/storage.js');

const MOOD_MAP = {
  'good': '好',
  'normal': '一般',
  'bad': '差'
};

Page({

  data: {
    checkins: [],
    interventions: []
  },

  onShow() {
    const checkinsRaw = storage.getCheckins();
    // Sort desc
    checkinsRaw.sort((a, b) => b.timestamp - a.timestamp);

    const checkins = checkinsRaw.map(c => ({
      ...c,
      moodText: MOOD_MAP[c.mood] || c.mood
    }));

    const interventionsRaw = storage.getInterventions();
    // Sort by date string descending
    interventionsRaw.sort((a, b) => (a.date < b.date ? 1 : -1));

    const interventions = interventionsRaw.map(i => ({
      ...i,
      fmtDate: i.date.replace('T', ' ').substring(0, 16), // Simple format
      resultText: i.smoked ? '复吸' : '成功抵抗'
    }));

    this.setData({ checkins, interventions });
  }
})
