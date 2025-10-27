import { body, param, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import User from '../models/User.js';

// Common validation handler
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Phone number validation
const validatePhone = [
  body('phone')
    .matches(/^\+?[1-9]\d{1,14}$/)
    .withMessage('Invalid phone number format'),
  validate
];

// Product validation
const validateProduct = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be 5-100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be 10-1000 characters'),
  body('price')
    .isFloat({ min: 1 })
    .withMessage('Price must be a positive number'),
  body('category')
    .isIn(['electronics', 'furniture', 'vehicles', 'property', 'other'])
    .withMessage('Invalid category'),
  validate
];

// Chat message validation
const validateChatMessage = [
  body('content')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Message must be 1-500 characters'),
  body('priceProposal')
    .optional()
    .isFloat({ min: 1 })
    .withMessage('Invalid price proposal'),
  validate
];

// Rating validation
const validateRating = [
  body('score')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1-5'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comment must be less than 500 characters'),
  validate
];

// MongoDB ID validation
const validateMongoId = [
  param('id')
    .custom(value => mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid ID format'),
  validate
];

// Product existence check
const validateProductExists = [
  param('productId')
    .custom(async value => {
      const exists = await Product.exists({ _id: value });
      if (!exists) throw new Error('Product not found');
      return true;
    }),
  validate
];

// User existence check
const validateUserExists = [
  param('userId')
    .custom(async value => {
      const exists = await User.exists({ _id: value });
      if (!exists) throw new Error('User not found');
      return true;
    }),
  validate
];

export {
  validate,
  validatePhone,
  validateProduct,
  validateChatMessage,
  validateRating,
  validateMongoId,
  validateProductExists,
  validateUserExists
};