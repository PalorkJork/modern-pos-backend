// /backend/routes/categoryRoutes.js

const express = require('express');
const { Category } = require('../models');
const router = express.Router();

// GET all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories', error });
  }
});

// POST a new category
router.post('/', async (req, res) => {
  try {
    const newCategory = await Category.create({ name: req.body.name });
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(400).json({ message: 'Error creating category', error });
  }
});

// PUT (update) a category
router.put('/:id', async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });

    await category.update({ name: req.body.name });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Error updating category', error });
  }
});

// DELETE a category
router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });

    await category.destroy();
    res.json({ message: 'Category deleted' });
  } catch (error) {
    // If a category has products linked to it, SQL will block the deletion by default 
    // to protect your data integrity!
    res.status(500).json({ message: 'Error deleting category', error });
  }
});

module.exports = router;