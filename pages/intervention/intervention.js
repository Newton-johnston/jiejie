// pages/intervention/intervention.js
const storage = require('../../utils/storage.js');

const ADVICE_MAP = {
  '压力': '深呼吸 5 次，或者去洗把脸。',
  '无聊': '整理一下桌面，或者做 10 个深蹲。',
  '饭后': '站起来走走，喝一杯水，刷个牙。',
  '应酬': '手里拿一杯水，告诉别人你在“排毒”。',
  '看到别人抽': '离开现场 5 分钟，去呼吸新鲜空气。',
  '负面情绪': '听一首喜欢的歌，或者写下你的感受。',
  '其他': '喝一杯凉水，做几次深呼吸。'
};

const TIMER_DURATION = 180; // 3 minutes = 180 seconds. For demo purposes, maybe shorter? Let's stick to 180 but I'll speed it up if needed for testing? No, let's do real logic.

Page({

  data: {
    step: 1,
    triggers: ['压力', '无聊', '饭后', '应酬', '看到别人抽', '负面情绪', '其他'],
    selectedTrigger: '',
    intensity: 5,
    advice: '',
    timeLeft: 180,
    timerEnded: false,
    didSmoke: false,
    feedbackMessage: ''
  },

  selectTrigger(e) {
    const trigger = e.currentTarget.dataset.value;
    this.setData({
      selectedTrigger: trigger,
      step: 2
    });
  },

  intensityChange(e) {
    this.setData({ intensity: e.detail.value });
  },

  nextStep() {
    this.setData({
      step: 3,
      advice: ADVICE_MAP[this.data.selectedTrigger] || ADVICE_MAP['其他']
    });
    this.startTimer();
  },

  startTimer() {
    const interval = setInterval(() => {
      if (this.data.timeLeft <= 0) {
        clearInterval(interval);
        this.setData({ timerEnded: true });
        return;
      }
      this.setData({ timeLeft: this.data.timeLeft - 1 });
    }, 1000);
  },

  finishTimer() {
    this.setData({ step: 4 });
  },

  recordResult(e) {
    const smoked = e.currentTarget.dataset.smoked === 'true'; // data-smoked is string
    let msg = '';

    if (smoked) {
      msg = '复吸并不代表失败，它是过程的一部分。别灰心，下次再来。';
    } else {
      msg = '太棒了！你战胜了自己！';
      // Grant badge fragment logic could go here
      storage.addBadge('survived_urge');
    }

    this.setData({
      didSmoke: smoked,
      feedbackMessage: msg,
      step: 5
    });

    // Save record
    const record = {
      date: new Date().toISOString(),
      trigger: this.data.selectedTrigger,
      intensity: this.data.intensity,
      smoked: smoked
    };
    storage.addIntervention(record);
  },

  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
})
