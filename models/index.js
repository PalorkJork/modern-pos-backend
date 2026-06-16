// /backend/models/index.js

const sequelize = require('../config/database');
const Category = require('./Category');
const Product = require('./Product');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const User = require('./User');
const Customer = require('./Customer'); // <-- 1. Import it

// Existing Relationships
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });

// NEW Relationship: Customers and Orders
Customer.hasMany(Order, { foreignKey: 'customerId' });
// An order belongs to a customer (allowNull is true by default, meaning "walk-in" customers don't need an account)
Order.belongsTo(Customer, { foreignKey: 'customerId' }); 

module.exports = {
  sequelize,
  Category,
  Product,
  Order,
  OrderItem,
  User,
  Customer // <-- 2. Export it
};