// pages/checkin/checkin.js
const storage = require('../../utils/storage.js');

Page({

  data: {
    smokeStatus: '',
    smokedCount: 0,
    mood: ''
  },

  smokeChange(e) {
    this.setData({ smokeStatus: e.detail.value });
  },

  countInput(e) {
    this.setData({ smokedCount: parseInt(e.detail.value) || 0 });
  },

  moodChange(e) {
    this.setData({ mood: e.detail.value });
  },

  submitCheckin() {
    if (!this.data.smokeStatus || !this.data.mood) {
      wx.showToast({
        title: '请回答所有问题',
        icon: 'none'
      });
      return;
    }

    const record = {
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      timestamp: new Date().getTime(),
      smokeStatus: this.data.smokeStatus,
      smokedCount: (this.data.smokeStatus === 'no') ? 0 : this.data.smokedCount,
      mood: this.data.mood
    };

    storage.addCheckin(record);

    // Check for badges
    this.checkBadges(record);

    wx.showToast({
      title: '打卡成功',
      icon: 'success',
      duration: 2000,
      success: () => {
        wx.switchTab({
          url: '/pages/index/index'
        });
      }
    });
  },

  checkBadges(currentRecord) {
    // Simple logic for MVP badges
    const checkins = storage.getCheckins();

    // 1. First Day Badge
    if (checkins.length === 1) {
      storage.addBadge('first_day');
    }

    // 2. Consecutive 3 Days
    if (checkins.length >= 3) {
        // Sort by date desc
        const sorted = checkins.sort((a, b) => b.timestamp - a.timestamp);
        // Filter unique days
        const uniqueDays = [...new Set(checkins.map(c => c.date))].sort().reverse();

        if (uniqueDays.length >= 3) {
            const d1 = new Date(uniqueDays[0]);
            const d2 = new Date(uniqueDays[1]);
            const d3 = new Date(uniqueDays[2]);

            // Check diff is 1 day (approx 86400000 ms)
            const oneDay = 24 * 60 * 60 * 1000;
            // Allow slight variance (1.1 days) to account for time differences
            if ((d1 - d2 < oneDay * 1.1) && (d2 - d3 < oneDay * 1.1)) {
                storage.addBadge('3_days_streak');
            }
        }

        if (uniqueDays.length >= 7) {
            let streak = 1;
            for (let i = 0; i < uniqueDays.length - 1; i++) {
                const curr = new Date(uniqueDays[i]);
                const prev = new Date(uniqueDays[i+1]);
                if (curr - prev < oneDay * 1.1) {
                    streak++;
                } else {
                    break;
                }
            }
            if (streak >= 7) {
                storage.addBadge('7_days_streak');
            }
        }
    }
  }
})
