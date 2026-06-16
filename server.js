// /backend/server.js

const express = require('express');
const cors = require('cors'); // 1. Import CORS
const { sequelize } = require('./models');

const productRoutes = require('./routes/productRoutes'); // 1. Import the routes
const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes'); // <-- 1. Import it
const customerRoutes = require('./routes/customerRoutes');
const userRoutes = require('./routes/userRoutes');

const fs = require('fs'); // Built into Node.js, helps manage files
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- NEW: Create the uploads folder if it doesn't exist ---
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// 2. Tell Express to use the routes when someone visits /api/products
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes); // <-- 2. Use it
app.use('/api/customers', customerRoutes);
app.use('/api/users', userRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const startServer = async () => {
  try {
    await sequelize.sync({ alter: true }); 
    console.log('📦 Database synchronized successfully.');

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to sync database:', error);
  }
};

startServer();