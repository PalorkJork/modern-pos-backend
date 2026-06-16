// /backend/seed.js

const { sequelize, Category, Product } = require('./models');

const seedDatabase = async () => {
  try {
    // This connects to the DB and clears old tables so we start fresh
    await sequelize.sync({ force: true }); 

    // 1. Create Categories
    const beverageCategory = await Category.create({ name: 'Beverages', description: 'Cold drinks and sodas' });
    const snackCategory = await Category.create({ name: 'Snacks', description: 'Chips and candies' });

    // 2. Create Products and link them to Categories using categoryId
    await Product.bulkCreate([
      { name: 'Coca Cola 330ml', price: 1.50, stockQuantity: 50, categoryId: beverageCategory.id },
      { name: 'Orange Juice', price: 2.00, stockQuantity: 30, categoryId: beverageCategory.id },
      { name: 'Potato Chips', price: 1.25, stockQuantity: 100, categoryId: snackCategory.id },
      { name: 'Chocolate Bar', price: 1.00, stockQuantity: 75, categoryId: snackCategory.id },
    ]);

    console.log('🌱 Database seeded successfully with test products!');
    process.exit(); // Closes the script
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

seedDatabase();