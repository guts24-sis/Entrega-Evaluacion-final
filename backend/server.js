const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'chilehoy',
  password: 'sql', 
  port: 5432
});

const createApp = () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/indicadores', async (req, res) => {
    try {
      const { rows } = await pool.query('SELECT * FROM indicadores ORDER BY id');
      res.json(rows);
    } catch (err) {
      console.error('Error en query:', err.message);
      res.status(500).json({ error: err.message });
    }
  });

  return app; 
};

if (require.main === module) {
  const app = createApp();
  app.listen(5000, () => {
    console.log('BACKEND CORRIENDO EN http://localhost:5000');
  });
}

module.exports = createApp; 