import Otp from '../models/Otp.js';
import User from '../models/User.js';
import twilioClient from '../config/twilio.js';
import jwt from 'jsonwebtoken';

export const sendOTP = async (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  try {
    await Otp.findOneAndUpdate(
      { phone },
      { otp, expiresAt: Date.now() + 300000 },
      { upsert: true, new: true }
    );

    await twilioClient.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.TWILIO_PHONE,
      to: phone
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

export const verifyOTP = async (req, res) => {
  const { phone, otp } = req.body;
  
  try {
    const record = await Otp.findOne({ phone });
    if (!record || record.otp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    let user = await User.findOne({ phone });
    if (!user) {
      user = await User.create({ phone });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'OTP verification failed' });
  }
};