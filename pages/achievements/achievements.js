// pages/achievements/achievements.js
const storage = require('../../utils/storage.js');

const ALL_BADGES = [
  { id: 'first_day', name: '迈出第一步', desc: '完成第 1 次打卡' },
  { id: '3_days_streak', name: '坚持不懈', desc: '连续打卡 3 天' },
  { id: '7_days_streak', name: '习惯养成', desc: '连续打卡 7 天' },
  { id: 'survived_urge', name: '战胜心魔', desc: '成功抵抗一次烟瘾' },
  // { id: 'money_saver', name: '储蓄罐', desc: '节省超过 100 元' } // Logic not implemented yet
];

Page({

  data: {
    badges: []
  },

  onShow() {
    const unlockedIds = storage.getBadges();
    const badges = ALL_BADGES.map(b => ({
      ...b,
      unlocked: unlockedIds.includes(b.id)
    }));

    this.setData({ badges });
  }
})
