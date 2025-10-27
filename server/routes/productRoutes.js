// // server/routes/productRoutes.js
// import express from "express";
// import {
//   getProducts,
//   createProduct,
//   getProductDetails,
//   updateProductPrice,
// } from "../controllers/productController.js";
// //import { protect } from "../middlewares/authMiddleware.js"; // assuming you have auth
// import authMiddleware from '../middlewares/authMiddleware.js';


// const router = express.Router();

// // GET all products (with search, filter, pagination, sort)
// router.get("/", getProducts);

// // GET product details by ID
// router.get("/:id", getProductDetails);

// // POST new product (only logged-in users can create)
// router.post("/", protect, createProduct);

// // PUT update product price (only seller can update)
// router.put("/:id/price", protect, updateProductPrice);

// export default router;

import express from "express";
import {
  getProducts,
  createProduct,
  getProductDetails,
  updateProductPrice,
} from "../controllers/productController.js";
import authMiddleware from "../middlewares/authMiddleware.js"; // ✅ correct import

const router = express.Router();

// GET all products (with search, filter, pagination, sort)
router.get("/", getProducts);

// GET product details by ID
router.get("/:id", getProductDetails);

// POST new product (only logged-in users can create)
router.post("/", authMiddleware, createProduct); // ✅ use authMiddleware here

// PUT update product price (only seller can update)
router.put("/:id/price", authMiddleware, updateProductPrice); // ✅ use authMiddleware here

export default router;
