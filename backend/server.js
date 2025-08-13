require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth');
const memberRoutes = require('./routes/members');
const connectDB = require('./config/db');
const mongoose = require('mongoose');

app.use(cors());
app.use(express.json());

if (!process.env.JWT_SECRET) {
  console.warn('Warning: JWT_SECRET is not set. Login will fail. Set it in backend/.env');
}

// MongoDB connection is established during startup (see below)

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const connected = mongoose.connection.readyState === 1;
    res.json({ status: 'ok', db: connected ? 'connected' : 'disconnected', ok: connected });
  } catch (err) {
    res.status(500).json({ status: 'error', db: 'disconnected', error: err.message || String(err) });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
// Start server after DB connects
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err.message || err);
    process.exit(1);
  }
})();
