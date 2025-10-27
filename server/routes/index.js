// import express from 'express';
// import authRoutes from './authRoutes.js';
// import productRoutes from './products.js';
// import chatRoutes from './chat.js';
// import productRoutes from './productRoutes.js';
// import chatRoutes from './chatRoutes.js';

import express from 'express';
import authRoutes from './authRoutes.js';
import productRoutes from './productRoutes.js';
import chatRoutes from './chatRoutes.js';


const router = express.Router();

// Base API route
router.get('/', (req, res) => {
  res.json({ message: 'OLX Clone API' });
});

// Main routes
router.use('/api/auth', authRoutes);
router.use('/api/products', productRoutes);
router.use('/api/chats', chatRoutes);

// 404 Handler
router.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

export default router;