// /backend/models/Customer.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Customer = sequelize.define('Customer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    unique: true, // Phone numbers are great for looking up customers at the register!
    allowNull: false,
  },
  rank: {
    type: DataTypes.STRING,
    defaultValue: 'Normal', // Can be 'Normal', 'VIP', 'Gold', etc.
  },
  discountRate: {
    type: DataTypes.DECIMAL(5, 2), 
    defaultValue: 0.00, // E.g., 0.05 for a 5% discount, 0.10 for 10%
  }
});

module.exports = Customer;