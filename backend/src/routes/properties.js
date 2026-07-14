const express = require('express');
const { pool } = require('../db');
const router = express.Router();

// GET /api/properties — list all
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(`
      SELECT p.*, vt.splat_url, vt.status AS tour_status
      FROM properties p
      LEFT JOIN virtual_tours vt ON vt.property_id = p.id
      ORDER BY p.created_at DESC
    `);
    res.json(rows);
  } catch (err) { next(err); }
});

// GET /api/properties/:id — single property
router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query(`
      SELECT p.*, vt.splat_url, vt.status AS tour_status, vt.id AS tour_id
      FROM properties p
      LEFT JOIN virtual_tours vt ON vt.property_id = p.id
      WHERE p.id = $1
    `, [req.params.id]);

    if (!rows.length) return res.status(404).json({ error: 'Property not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// POST /api/properties — create
router.post('/', async (req, res, next) => {
  const {
    title, description, address, city, state, price,
    bedrooms, bathrooms, area_sqft, thumbnail_url, agent_name, agent_email
  } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Validation Error: title is required and must be a non-empty string.' });
  }
  if (!address || typeof address !== 'string' || !address.trim()) {
    return res.status(400).json({ error: 'Validation Error: address is required and must be a non-empty string.' });
  }
  if (price === undefined || isNaN(Number(price)) || Number(price) <= 0) {
    return res.status(400).json({ error: 'Validation Error: price is required and must be a positive number.' });
  }
  if (bedrooms !== undefined && isNaN(Number(bedrooms))) {
    return res.status(400).json({ error: 'Validation Error: bedrooms must be a number.' });
  }
  if (bathrooms !== undefined && isNaN(Number(bathrooms))) {
    return res.status(400).json({ error: 'Validation Error: bathrooms must be a number.' });
  }
  if (area_sqft !== undefined && isNaN(Number(area_sqft))) {
    return res.status(400).json({ error: 'Validation Error: area_sqft must be a number.' });
  }

  try {
    const { rows } = await pool.query(`
      INSERT INTO properties
        (title, description, address, city, state, price, bedrooms, bathrooms, area_sqft, thumbnail_url, agent_name, agent_email)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING *
    `, [title, description, address, city, state, price, bedrooms, bathrooms, area_sqft, thumbnail_url, agent_name, agent_email]);

    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

// PUT /api/properties/:id — update
router.put('/:id', async (req, res, next) => {
  const fields = ['title','description','address','city','state','price','bedrooms','bathrooms','area_sqft','thumbnail_url'];
  const values = [];
  const sets   = [];

  fields.forEach((f, i) => {
    if (req.body[f] !== undefined) {
      sets.push(`${f} = $${values.length + 1}`);
      values.push(req.body[f]);
    }
  });

  if (!sets.length) return res.status(400).json({ error: 'No fields to update' });
  values.push(req.params.id);

  try {
    const { rows } = await pool.query(
      `UPDATE properties SET ${sets.join(', ')}, updated_at = NOW() WHERE id = $${values.length} RETURNING *`,
      values
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// DELETE /api/properties/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await pool.query('DELETE FROM properties WHERE id = $1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
