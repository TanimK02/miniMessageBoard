const { Pool } = require("pg");
require('dotenv').config();

const dbURL = process.env.DB_PROD;

module.exports = new Pool({
    connectionString: dbURL
})