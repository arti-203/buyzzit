import express from 'express';
import { getProducts, createProduct } from '../controllers/productController.js';
import authMiddleware from '../middlewares/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.post('/', authMiddleware, createProduct);

export default router;