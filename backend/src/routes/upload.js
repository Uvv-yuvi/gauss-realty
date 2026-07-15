const express = require('express');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');
const { v4: uuidv4 } = require('uuid');
const { pool } = require('../db');

const router = express.Router();

// ── Storage: local (PoC mode) or S3 ─────────────────────────────────────────
const USE_S3 = !!(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_BUCKET_NAME);

let upload;
let imageUpload;

if (USE_S3) {
  const { S3Client }  = require('@aws-sdk/client-s3');
  const multerS3      = require('multer-s3');

  const s3 = new S3Client({
    region: process.env.AWS_REGION || 'us-east-1',
    credentials: {
      accessKeyId:     process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });

  upload = multer({
    storage: multerS3({
      s3,
      bucket: process.env.AWS_BUCKET_NAME,
      contentType: multerS3.AUTO_CONTENT_TYPE,
      key: (req, file, cb) => cb(null, `splats/${uuidv4()}-${file.originalname}`),
    }),
    limits: { fileSize: 500 * 1024 * 1024 }, // 500 MB
    fileFilter: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      if (['.splat', '.ply', '.compressed'].includes(ext)) return cb(null, true);
      cb(new Error('Only .splat / .ply files allowed'));
    },
  });

  imageUpload = multer({
    storage: multerS3({
      s3,
      bucket: process.env.AWS_BUCKET_NAME,
      contentType: multerS3.AUTO_CONTENT_TYPE,
      key: (req, file, cb) => cb(null, `thumbnails/${uuidv4()}-${file.originalname}`),
    }),
    limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
    fileFilter: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      if (['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'].includes(ext)) return cb(null, true);
      cb(new Error('Only image files (.jpg, .png, .webp, etc.) are allowed'));
    },
  });

  console.log('📦 Storage: AWS S3 (', process.env.AWS_BUCKET_NAME, ')');
} else {
  // Local storage fallback
  const uploadDir = path.join(__dirname, '../../uploads');
  fs.mkdirSync(uploadDir, { recursive: true });

  upload = multer({
    storage: multer.diskStorage({
      destination: (req, file, cb) => cb(null, uploadDir),
      filename: (req, file, cb) => cb(null, `${uuidv4()}${path.extname(file.originalname)}`),
    }),
    limits: { fileSize: 500 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      if (['.splat', '.ply', '.compressed'].includes(ext)) return cb(null, true);
      cb(new Error('Only .splat / .ply files allowed'));
    },
  });

  imageUpload = multer({
    storage: multer.diskStorage({
      destination: (req, file, cb) => cb(null, uploadDir),
      filename: (req, file, cb) => cb(null, `thumb-${uuidv4()}${path.extname(file.originalname)}`),
    }),
    limits: { fileSize: 20 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      if (['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'].includes(ext)) return cb(null, true);
      cb(new Error('Only image files (.jpg, .png, .webp, etc.) are allowed'));
    },
  });

  console.log('📁 Storage: Local (PoC mode) — uploads/ directory');
}

// POST /api/upload — upload a .splat file and link to a property
router.post('/', upload.single('splatFile'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file provided' });

    const propertyId = req.body.property_id;
    if (!propertyId) return res.status(400).json({ error: 'property_id required' });

    // Determine the public URL of the uploaded file
    const splatUrl = USE_S3
      ? req.file.location  // S3 URL
      : `${process.env.BACKEND_URL || 'http://localhost:4000'}/uploads/${req.file.filename}`;

    // Upsert virtual_tours record
    const { rows } = await pool.query(`
      INSERT INTO virtual_tours (property_id, splat_url, status)
      VALUES ($1, $2, 'ready')
      ON CONFLICT (property_id)
      DO UPDATE SET splat_url = EXCLUDED.splat_url, status = 'ready', updated_at = NOW()
      RETURNING *
    `, [propertyId, splatUrl]);

    res.status(201).json({
      message: 'Upload successful',
      tour: rows[0],
      storage: USE_S3 ? 's3' : 'local',
    });
  } catch (err) { next(err); }
});

// POST /api/upload/image — upload a property thumbnail or image
router.post('/image', imageUpload.single('imageFile'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image file provided' });

    const imageUrl = USE_S3
      ? req.file.location
      : `${process.env.BACKEND_URL || 'http://localhost:4000'}/uploads/${req.file.filename}`;

    const propertyId = req.body.property_id;
    if (propertyId) {
      await pool.query('UPDATE properties SET thumbnail_url = $1, updated_at = NOW() WHERE id = $2', [imageUrl, propertyId]);
    }

    res.status(201).json({
      message: 'Image upload successful',
      url: imageUrl,
      storage: USE_S3 ? 's3' : 'local',
    });
  } catch (err) { next(err); }
});

// GET /api/upload/signed-url?key=... — generate a pre-signed S3 URL (S3 mode only)
router.get('/signed-url', async (req, res, next) => {
  if (!USE_S3) return res.status(501).json({ error: 'S3 not configured — running in local mode' });

  try {
    const { GetObjectCommand, S3Client } = require('@aws-sdk/client-s3');
    const { getSignedUrl }               = require('@aws-sdk/s3-request-presigner');

    const s3  = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });
    const key = req.query.key;
    if (!key) return res.status(400).json({ error: 'key query param required' });

    const url = await getSignedUrl(
      s3,
      new GetObjectCommand({ Bucket: process.env.AWS_BUCKET_NAME, Key: key }),
      { expiresIn: 3600 }
    );

    res.json({ url, expiresIn: 3600 });
  } catch (err) { next(err); }
});

module.exports = router;
