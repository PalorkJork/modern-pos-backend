// /backend/models/Order.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// This acts as the main receipt
const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  }
});

module.exports = Order;