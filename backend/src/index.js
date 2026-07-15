const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const propertiesRouter = require('./routes/properties');
const uploadRouter = require('./routes/upload');

require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3000').split(',');
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS blocked: ${origin}`));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(express.json());
app.use(morgan('dev'));

// Serve locally uploaded splat / image files
// Open CORS is required here so the PlayCanvas SuperSplat viewer
// (hosted on playcanvas.github.io) can fetch .ply files cross-origin.
const uploadDir = path.join(__dirname, '../uploads');
app.use('/uploads', (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Range');
  res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Range');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
}, express.static(uploadDir));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/properties', propertiesRouter);
app.use('/api/upload', uploadRouter);

app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  const isProd = process.env.NODE_ENV === 'production';
  res.status(err.status || 500).json({
    error: isProd && !err.status ? 'Internal Server Error' : (err.message || 'Internal Server Error'),
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🏡 Gauss API running → http://localhost:${PORT}`);
    console.log(`📁 Static uploads   → http://localhost:${PORT}/uploads`);
    console.log(`❤️  Health check    → http://localhost:${PORT}/api/health`);
  });
}

module.exports = app;
