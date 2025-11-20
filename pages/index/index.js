// pages/index/index.js
const storage = require('../../utils/storage.js');

Page({
  data: {
    hasPlan: false,
    daysQuit: 0,
    moneySaved: 0,
    cigarettesNotSmoked: 0,
    mode: '',
    hasCheckedIn: false
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const plan = storage.getPlan();
    if (!plan) {
      this.setData({ hasPlan: false });
      return;
    }

    // Calculate days quit
    const now = new Date();
    const start = new Date(plan.startDate);
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Calculate savings and less smoked
    // Simple logic:
    // If Mode A (Cold Turkey): Assume prev habit was say 20 a day (Not captured in MVP form, but let's assume 20 or use dailyTarget if provided or just ignore specific 'less smoked' logic for generic 'days * 20')
    // Actually PRD says:
    // Mode A: Accumulate from 0.
    // Mode B: User inputs daily, stats = Target - Actual.

    // For MVP visualization without complex daily logs aggregation in this view yet,
    // I will use a rough estimation or just 0 for now if no logs.
    // However, to make it look good, let's try to aggregate from Checkins if available.

    const checkins = storage.getCheckins();

    let totalSavedMoney = 0;
    let totalLessSmoked = 0;

    // Price per stick
    const pricePerStick = plan.pricePerPack / 20;

    if (plan.mode === 'A') {
        // Cold turkey: Assume they saved whatever a "pack a day" or similar standard user does?
        // The PRD doesn't specify "Previous Amount" input in Plan.
        // Let's assume the "Daily Target" in Mode B was their "Previous Amount" if they switched?
        // Or better, let's just use the logic:
        // "Mode 1 (Cold Turkey): Accumulate from '0 smoked'".
        // It implies we count days * (average consumption). But we don't have average consumption.
        // Let's fallback to 20 cigarettes/day as a standard placeholder if not provided.
        const dailyAvg = 20;
        totalLessSmoked = diffDays * dailyAvg;
        totalSavedMoney = totalLessSmoked * pricePerStick;
    } else {
        // Reduction Mode
        // We need to sum up (Target - Actual) from checkins.
        // If no checkin for a day, maybe assume they met target? Or assume they didn't?
        // Let's iterate checkins.
        checkins.forEach(log => {
            // log has { date, smokedCount, ... }
            // detailed logic requires parsing dates.
            // For MVP Dashboard load, let's keep it simple.
            // We will refine this when we implement Checkin logic.
            if (log.smokedCount !== undefined) {
                 const saved = plan.dailyTarget - log.smokedCount;
                 if (saved > 0) {
                     totalLessSmoked += saved;
                 }
            }
        });
        totalSavedMoney = totalLessSmoked * pricePerStick;
    }

    // Check if checked in today
    const todayStr = now.toISOString().split('T')[0];
    const todayCheckin = checkins.find(c => c.date === todayStr);

    this.setData({
      hasPlan: true,
      daysQuit: diffDays,
      moneySaved: totalSavedMoney.toFixed(1),
      cigarettesNotSmoked: totalLessSmoked,
      mode: plan.mode,
      hasCheckedIn: !!todayCheckin
    });
  },

  goToPlan() {
    wx.navigateTo({
      url: '/pages/plan/plan'
    });
  },

  startIntervention() {
    wx.navigateTo({
      url: '/pages/intervention/intervention'
    });
  },

  goToCheckin() {
    wx.navigateTo({
      url: '/pages/checkin/checkin'
    });
  }
})
