// /backend/config/database.js

const { Sequelize } = require('sequelize');
require('dotenv').config(); // This loads the secrets from your .env file

// Set up the Sequelize connection using our environment variables
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres', // Telling Sequelize we are using PostgreSQL
    logging: false,      // Set to true if you want to see the raw SQL queries in the console
  }
);

// Test the connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

testConnection();

module.exports = sequelize;