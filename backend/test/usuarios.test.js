jest.mock('pg');

const request = require('supertest');
const app = require('../server');

describe("API Indicadores", () => {
it("GET /api/indicadores responde 200", async () => {
    const res = await request(app).get('/api/indicadores');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
});
});
