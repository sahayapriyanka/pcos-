const CycleData = require('../models/CycleData');

// GET /api/cycle
exports.getCycle = async (req, res) => {
  try {
    const data = await CycleData.findOne({ user: req.user._id });
    res.json({ success: true, data: data || {} });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// POST /api/cycle — upsert
exports.setCycle = async (req, res) => {
  try {
    const { lastPeriod, cycleLength, periodLength } = req.body;
    const data = await CycleData.findOneAndUpdate(
      { user: req.user._id },
      {
        lastPeriod,
        cycleLength: cycleLength || 28,
        periodLength: periodLength || 5,
        // Append to history if it's a new period date
        $addToSet: { periodHistory: lastPeriod },
      },
      { new: true, upsert: true }
    );
    res.json({ success: true, data });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

// GET /api/cycle/predict — next period + current phase
exports.predict = async (req, res) => {
  try {
    const data = await CycleData.findOne({ user: req.user._id });
    if (!data?.lastPeriod) return res.json({ success: true, data: null });

    const start = new Date(data.lastPeriod);
    const now   = new Date();
    const dayOfCycle = Math.floor((now - start) / 86400000) % data.cycleLength + 1;
    const phase =
      dayOfCycle <= data.periodLength ? 'Menstrual' :
      dayOfCycle <= 13               ? 'Follicular' :
      dayOfCycle <= 16               ? 'Ovulation' : 'Luteal';

    const next = new Date(start);
    next.setDate(next.getDate() + data.cycleLength);
    const daysUntilNext = Math.max(0, Math.floor((next - now) / 86400000));

    res.json({ success: true, data: { dayOfCycle, phase, daysUntilNext, nextPeriod: next.toISOString().split('T')[0], cycleLength: data.cycleLength } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};
