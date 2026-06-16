// /backend/models/Category.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false, // A category MUST have a name
  },
  description: {
    type: DataTypes.TEXT,
  }
});

module.exports = Category;