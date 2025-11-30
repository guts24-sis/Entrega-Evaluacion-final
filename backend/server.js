const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'CFT',
  password: 'sql',
  port: 5432,
});

let cacheIndicadores = [];

async function cargarCacheInicial() {
  try {
    console.log("Cargando cache inicial desde PostgreSQL...");
    const result = await pool.query("SELECT * FROM indicadores ORDER BY id");
    cacheIndicadores = result.rows;
    console.log(`Cache inicial cargado con ${cacheIndicadores.length} registros.`);
  } catch (err) {
    console.log("No se pudo cargar cache inicial (Postgre apagado).");
  }
}

app.get('/api/indicadores', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM indicadores ORDER BY id");
    cacheIndicadores = result.rows;              
    return res.json(result.rows);
  } catch (err) {
    console.log("PostgreSQL apagado. Devolviendo datos desde CACHE...");
    
    if (cacheIndicadores.length > 0) {
      return res.json(cacheIndicadores);        
    }

    return res.status(500).json({ error: "No hay datos en cache" });
  }
});

app.listen(5000, () => {
  console.log("BACKEND en http://localhost:5000");
  cargarCacheInicial(); 
});

module.exports = app;
