const { Pool } = require('pg');

const pool = new Pool({
user: 'postgres',           
host: 'localhost',
database: 'CFT',       
password: 'sql',         
port: 5432,
max: 20,
idleTimeoutMillis: 30000,
connectionTimeoutMillis: 2000,
});