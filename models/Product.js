// /backend/models/Product.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2), // Handles money accurately (e.g., 10.99)
    allowNull: false,
  },
  stockQuantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0, // When a new product is added, stock starts at 0 by default
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true, // It's okay if a product doesn't have an image right away
  }
});

module.exports = Product;