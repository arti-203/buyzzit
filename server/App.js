import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
//import routes from './routes/index.js';

//import authMiddleware from './middlewares/auth.js';
import authMiddleware from './middlewares/authMiddleware.js';

import productRoutes from './routes/productRoutes.js';
import authRoutes from './routes/authRoutes.js'; // For login/signup


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Public Routes
app.use('/api/auth', authRoutes); // login, signup

// Protected Routes
app.use('/api/products', authMiddleware, productRoutes); // Protected by authMiddleware

// Default route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Connect DB and start server
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('DB connection error:', error);
  });
