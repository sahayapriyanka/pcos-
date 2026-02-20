const mongoose = require('mongoose');

const FLOWS    = ['None', 'Spotting', 'Light', 'Medium', 'Heavy'];
const MOODS    = ['😊 Happy', '😌 Calm', '😢 Sad', '😤 Irritable', '😴 Tired', '🥰 Loving', '😰 Anxious', '🔥 Energized'];
const SYMPTOMS = ['Cramps','Bloating','Fatigue','Headache','Mood swings','Acne','Hair loss','Nausea','Back pain','Cravings','Tender breasts','Anxiety'];

const HealthLogSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date:     { type: String, required: true },   // YYYY-MM-DD string for easy lookup
  flow:     { type: String, enum: FLOWS, default: 'None' },
  mood:     { type: String },
  symptoms: [{ type: String, enum: SYMPTOMS }],
  water:    { type: Number, default: 0, min: 0, max: 10 },
  sleep:    { type: Number, default: 7, min: 0, max: 24 },
  notes:    { type: String, maxlength: 2000 },
  weight:   { type: Number },
}, { timestamps: true });

// One log per user per date
HealthLogSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('HealthLog', HealthLogSchema);
