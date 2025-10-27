import express from 'express';
import { sendOTP, verifyOTP } from '../controllers/authController.js';
import { validatePhone } from '../middlewares/validation.js';

const router = express.Router();

// @desc    Send OTP to phone
// @route   POST /api/auth/send-otp
// @access  Public
router.post('/send-otp', validatePhone, sendOTP);

// @desc    Verify OTP and login
// @route   POST /api/auth/verify-otp
// @access  Public
router.post('/verify-otp', validatePhone, verifyOTP);

export default router;