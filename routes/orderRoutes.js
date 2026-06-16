// /backend/routes/orderRoutes.js

const express = require('express');
const { Order, OrderItem, Product, Category, Customer } = require('../models');
const router = express.Router();

// GET all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { 
          model: OrderItem, 
          as: 'items', 
          include: [{ model: Product }] 
        },
        { 
          model: Customer // <-- NEW: Include the customer data!
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error });
  }
});

// --- UPDATED: POST a new order (Checkout) ---
router.post('/checkout', async (req, res) => {
  const { cart, totalAmount, customerId } = req.body; // 1. Extract customerId

  try {
    // 2. Save customerId to the order (if null, it means it's a walk-in customer)
    const order = await Order.create({ totalAmount, customerId });

    for (const item of cart) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.id,
        quantity: item.quantity,
        priceAtPurchase: item.price
      });

      const product = await Product.findByPk(item.id);
      if (product) {
        product.stockQuantity -= item.quantity;
        await product.save();
      }
    }

    res.status(201).json({ message: 'Checkout successful', order });
  } catch (error) {
    console.error('Checkout Error:', error);
    res.status(500).json({ message: 'Error processing checkout', error });
  }
});

module.exports = router;