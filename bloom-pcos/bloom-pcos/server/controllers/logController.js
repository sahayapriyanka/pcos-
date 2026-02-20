const HealthLog = require('../models/HealthLog');

// GET /api/logs
exports.getLogs = async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.from) filter.date = { $gte: req.query.from };
    if (req.query.to)   filter.date = { ...filter.date, $lte: req.query.to };
    const logs = await HealthLog.find(filter).sort({ date: -1 });
    res.json({ success: true, count: logs.length, data: logs });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// POST /api/logs — creates or updates today's log
exports.upsertLog = async (req, res) => {
  try {
    const date = req.body.date || new Date().toISOString().split('T')[0];
    const log = await HealthLog.findOneAndUpdate(
      { user: req.user._id, date },
      { ...req.body, user: req.user._id, date },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json({ success: true, data: log });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

// DELETE /api/logs/:date
exports.deleteLog = async (req, res) => {
  try {
    await HealthLog.findOneAndDelete({ user: req.user._id, date: req.params.date });
    res.json({ success: true, message: 'Log deleted' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// GET /api/logs/stats
exports.getStats = async (req, res) => {
  try {
    const logs = await HealthLog.find({ user: req.user._id });
    const total = logs.length;
    const avgSleep = total ? (logs.reduce((a, l) => a + (l.sleep || 0), 0) / total).toFixed(1) : 0;
    const avgWater = total ? (logs.reduce((a, l) => a + (l.water || 0), 0) / total).toFixed(1) : 0;

    const symptomCount = {};
    logs.forEach(l => (l.symptoms || []).forEach(s => { symptomCount[s] = (symptomCount[s] || 0) + 1; }));
    const topSymptoms = Object.entries(symptomCount).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => ({ name: k, count: v }));

    const moodCount = {};
    logs.forEach(l => { if (l.mood) moodCount[l.mood] = (moodCount[l.mood] || 0) + 1; });

    res.json({ success: true, data: { total, avgSleep, avgWater, topSymptoms, moodCount } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};
