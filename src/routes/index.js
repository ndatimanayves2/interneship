import express from 'express';
import db from '../database/models/index.js';
import userRoutes from './users.js';
import productRoutes from './products.js';
import shopRoutes from './shop.js';
import orderRoutes from './orders.js';
// Auth routes are mounted directly in index.js

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

router.get('/posts', async (req, res) => {
  const posts = await db.Post.findAll({
    include: [{ model: db.User, as: 'author', attributes: ['id', 'name', 'email', 'location'] }],
  });
  res.json(posts);
});

router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/shop', shopRoutes);
router.use('/orders', orderRoutes);

export default router;
