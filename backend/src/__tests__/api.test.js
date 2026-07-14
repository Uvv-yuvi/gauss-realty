const request = require('supertest');
const app = require('../index');
const { pool } = require('../db');

describe('Gauss Realty API Tests', () => {
  afterAll(async () => {
    // Close database connection pool to allow Jest to exit cleanly
    if (pool && pool.end) {
      await pool.end();
    }
  });

  describe('GET /api/health', () => {
    it('should return 200 OK with status ok', async () => {
      const res = await request(app).get('/api/health');
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('status', 'ok');
      expect(res.body).toHaveProperty('timestamp');
    });
  });

  describe('POST /api/properties - Input Validation', () => {
    it('should return 400 Bad Request when body is empty', async () => {
      const res = await request(app)
        .post('/api/properties')
        .send({});
      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('error');
      expect(res.body.error).toContain('Validation Error');
    });

    it('should return 400 Bad Request when address is missing', async () => {
      const res = await request(app)
        .post('/api/properties')
        .send({
          title: 'Test Property',
          price: 500000,
        });
      expect(res.statusCode).toEqual(400);
      expect(res.body.error).toContain('address is required');
    });

    it('should return 400 Bad Request when price is negative or zero', async () => {
      const res = await request(app)
        .post('/api/properties')
        .send({
          title: 'Test Property',
          address: '123 Test St',
          price: -100,
        });
      expect(res.statusCode).toEqual(400);
      expect(res.body.error).toContain('price is required and must be a positive number');
    });
  });
});
