import request from 'supertest';
import app from '../../../src/app.js';

describe('GET /alojamientos', () => {
  it('debe responder con código 200', async () => {
    const response = await request(app).get('/alojamientos');
    expect(response.statusCode).toBe(200);
  });
});