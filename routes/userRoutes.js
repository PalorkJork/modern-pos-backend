// /backend/routes/userRoutes.js

const express = require('express');
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const router = express.Router();

// GET all staff members (excluding passwords)
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching staff', error });
  }
});

// POST (Create) a new staff member
router.post('/', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    
    // Check if username is taken
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) return res.status(400).json({ message: 'Username already exists' });

    // Note: The User model has a beforeCreate hook that hashes the password automatically!
    const newUser = await User.create({ username, password, role });
    res.status(201).json({ id: newUser.id, username: newUser.username, role: newUser.role });
  } catch (error) {
    res.status(500).json({ message: 'Error creating staff account', error });
  }
});

// PUT (Update) a staff member
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { username, password, role } = req.body;
    const updateData = { username, role };

    // If the admin typed a new password, we must hash it before saving
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    await user.update(updateData);
    res.json({ id: user.id, username: user.username, role: user.role });
  } catch (error) {
    res.status(500).json({ message: 'Error updating staff account', error });
  }
});

// DELETE a staff member
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.destroy();
    res.json({ message: 'Staff member deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting staff account', error });
  }
});

module.exports = router;