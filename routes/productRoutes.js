// /backend/routes/productRoutes.js

const express = require('express');
const { Product, Category } = require('../models');
const multer = require('multer'); // 1. Import Multer
const path = require('path');
const router = express.Router();

// 2. Configure where and how Multer saves files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Save inside the local uploads folder
  },
  filename: (req, file, cb) => {
    // Give the file a unique name using the current timestamp
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// GET all products (unchanged)
router.get('/', async (req, res) => {
  try {
    const products = await Product.findAll({ include: [{ model: Category, as: 'category' }] });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error });
  }
});

// --- UPDATED POST ROUTE ---
// Notice the `upload.single('image')` middleware. This grabs the file before our code runs!
router.post('/', upload.single('image'), async (req, res) => {
  try {
    // req.body has the text fields, req.file has the image
    const { name, price, stockQuantity, categoryId } = req.body;
    
    // If an image was uploaded, save its local URL path. Otherwise, leave it null.
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const newProduct = await Product.create({
      name,
      price,
      stockQuantity,
      categoryId,
      imageUrl
    });

    res.status(201).json(newProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating product', error });
  }
});

// // --- NEW: UPDATE an existing product ---
// router.put('/:id', async (req, res) => {
//   try {
//     const product = await Product.findByPk(req.params.id);
//     if (!product) return res.status(404).json({ message: 'Product not found' });
    
//     await product.update(req.body);
//     res.json(product);
//   } catch (error) {
//     res.status(500).json({ message: 'Error updating product', error });
//   }
// });

// Add this inside /backend/routes/productRoutes.js (above router.delete)

// PUT (update) a product
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const { name, price, stockQuantity, categoryId } = req.body;
    
    // If a new file is uploaded, use the new path. Otherwise, keep the existing imageUrl.
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : product.imageUrl;

    await product.update({
      name,
      price,
      stockQuantity,
      categoryId,
      imageUrl
    });

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating product', error });
  }
});

// --- NEW: DELETE a product ---
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error });
  }
});

module.exports = router;