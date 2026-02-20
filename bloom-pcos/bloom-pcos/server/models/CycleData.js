const mongoose = require('mongoose');

const CycleDataSchema = new mongoose.Schema({
  user:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  lastPeriod:    { type: String },   // YYYY-MM-DD
  cycleLength:   { type: Number, default: 28, min: 21, max: 45 },
  periodLength:  { type: Number, default: 5,  min: 1,  max: 10 },
  periodHistory: [{ type: String }], // Array of YYYY-MM-DD dates
}, { timestamps: true });

module.exports = mongoose.model('CycleData', CycleDataSchema);
