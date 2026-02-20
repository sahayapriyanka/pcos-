const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes  = require('./routes/auth');
const logRoutes   = require('./routes/logs');
const cycleRoutes = require('./routes/cycle');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth',  authRoutes);
app.use('/api/logs',  logRoutes);
app.use('/api/cycle', cycleRoutes);

app.get('/api/health', (_, res) => res.json({ status: 'OK', app: 'Bloom PCOS Tracker 🌸' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || 'Server Error' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('🌸 MongoDB connected');
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Bloom server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch(err => { console.error('❌ DB Error:', err.message); process.exit(1); });
