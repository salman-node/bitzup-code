const mysql = require('mysql2');
const { config } = require('./config/config');
const dotenv = require('dotenv');
dotenv.config({path:"/home/ubuntu/bitzup/executionReport/.env"});


const connection = mysql.createConnection({
  host:process.env.host || config.host,
  database: process.env.database || config.database,
  user: process.env.user || config.user,
  password: process.env.password || config.password,
  connectTimeout: 20000
});

module.exports = connection;