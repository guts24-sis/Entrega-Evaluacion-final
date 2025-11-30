const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión real
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'chilehoy',
  password: 'sql',
  port: 5432,
});

// CACHE GLOBAL
let cacheIndicadores = [];

// Cargar cache al iniciar
async function cargarCache() {
  try {
    console.log("Cargando cache inicial...");
    const result = await pool.query('SELECT * FROM indicadores ORDER BY id');
    cacheIndicadores = result.rows;
    console.log(`Cache cargado con ${cacheIndicadores.length} indicadores`);
  } catch (error) {
    console.error("No se pudo cargar la cache inicial:", error.message);
  }
}

// Ruta API
app.get('/api/indicadores', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM indicadores ORDER BY id');
    cacheIndicadores = result.rows; // actualiza cache
    return res.json(result.rows);
  } catch (error) {
    // Si Postgre está apagado → responder con cache
    if (cacheIndicadores.length > 0) {
      console.warn("Postgre apagado. Devolviendo cache…");
      return res.json(cacheIndicadores);
    }
    return res.status(500).json({ error: "Error al conectar con PostgreSQL" });
  }
});

// Levantar server
if (require.main === module) {
  app.listen(5000, () => {
    console.log("BACKEND en http://localhost:5000");
    cargarCache();
  });
}

module.exports = app;
