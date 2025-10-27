import Otp from '../models/Otp.js';
import twilioClient from '../config/twilio.js';

const OTP_EXPIRY_MINUTES = 5;
const CLEANUP_INTERVAL = 60 * 60 * 1000; // 1 hour

export const generateOTP = async (phone) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  await Otp.findOneAndUpdate(
    { phone },
    { otp, expiresAt },
    { upsert: true, new: true }
  );

  return otp;
};

export const sendOTP = async (phone, otp) => {
  try {
    await twilioClient.messages.create({
      body: `Your OTP is ${otp}. It expires in ${OTP_EXPIRY_MINUTES} minutes.`,
      from: process.env.TWILIO_PHONE,
      to: phone
    });
  } catch (error) {
    throw new Error('Failed to send OTP via SMS');
  }
};

export const verifyOTP = async (phone, otp) => {
  const record = await Otp.findOne({ phone });
  
  if (!record) throw new Error('OTP not found');
  if (record.otp !== otp) throw new Error('Invalid OTP');
  if (record.expiresAt < new Date()) {
    await record.deleteOne();
    throw new Error('OTP expired');
  }

  await record.deleteOne();
  return true;
};

export const startCleanupJob = () => {
  setInterval(async () => {
    await Otp.deleteMany({ expiresAt: { $lt: new Date() } });
  }, CLEANUP_INTERVAL);
};