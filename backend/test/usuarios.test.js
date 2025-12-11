const request = require('supertest');
const createApp = require('../server');

describe('API Indicadores', () => {
let app;

beforeAll(() => {
    app = createApp(); // ← crea la app sin listen
});

it('GET /api/indicadores responde con status 200', async () => {
    const res = await request(app).get('/api/indicadores');
    expect(res.status).toBe(200);
});

it('GET /api/indicadores devuelve JSON', async () => {
    const res = await request(app).get('/api/indicadores');
    expect(res.headers['content-type']).toMatch(/json/);
});

it('GET /api/indicadores devuelve array con datos', async () => {
    const res = await request(app).get('/api/indicadores');
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
});

it('GET /api/indicadores acepta header Accept', async () => {
    const res = await request(app)
    .get('/api/indicadores')
    .set('Accept', 'application/json');
    expect(res.status).toBe(200);
});
});