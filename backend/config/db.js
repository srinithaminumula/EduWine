// backend/config/db.js
const { Pool } = require('pg');
require('dotenv').config();

/**
 * 🍷 EduWine Database Registry Configuration
 * We use a Pool to manage multiple institutional requests efficiently.
 */
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  // Additional institutional tuning
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // How long a client is allowed to remain idle before being closed
  connectionTimeoutMillis: 2000, // How long to wait before timing out when connecting a new client
});

// Event listener for successful registry connection
pool.on('connect', () => {
  // 🍷 Added logging for DB_NAME to verify the registry spelling
  console.log(`🏛️  Registry Database: ${process.env.DB_NAME}`);
  console.log('🏛️  Registry Connected: PostgreSQL database is ready for vintage data.');
});

// Event listener for unexpected errors in the cellar
pool.on('error', (err) => {
  console.error('❌ Registry Error: Unexpected error on idle database client', err);
  process.exit(-1);
});

module.exports = {
  /**
   * Global Query Method
   * @param {string} text - The SQL query string
   * @param {Array} params - The parameters for the query
   * @returns {Promise} - The result of the query
   */
  query: (text, params) => pool.query(text, params),
  
  // Helper to get a client from the pool for transactions
  getClient: () => pool.connect(),
};