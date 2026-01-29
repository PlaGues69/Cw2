const mongoose = require('mongoose');
require('dotenv').config();
const Category = require('../models/Category');

const MONGO = process.env.MONGODB_URI || 'mongodb://localhost:27017/luxaro';

const categories = [
  'Food',
  'Treats',
  'Toys',
  'Grooming',
  'Accessories',
  'Beds',
  'Training',
  'Health'
];

async function run() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to DB');

  for (const name of categories) {
    const exists = await Category.findOne({ name });
    if (!exists) {
      try {
        await Category.create({ name, isActive: true });
        console.log('Created category:', name);
      } catch (e) {
        console.error('Failed to create', name, e.message);
      }
    } else {
      console.log('Category exists:', name);
    }
  }

  await mongoose.disconnect();
  console.log('Done');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
