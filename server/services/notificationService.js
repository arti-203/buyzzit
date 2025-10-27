import User from '../models/User.js';
import twilioClient from '../config/twilio.js';
import { transport } from '../config/nodemailer.js';
import admin from '../config/firebase.js';

export const sendOTPNotification = async (phone, otp) => {
  try {
    await twilioClient.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.TWILIO_PHONE,
      to: phone
    });
  } catch (error) {
    throw new Error('Failed to send SMS notification');
  }
};

export const sendChatNotification = async (userId, message) => {
  try {
    const user = await User.findById(userId);
    
    // Send email notification
    if (user.notificationPreferences?.email) {
      await transport.sendMail({
        from: process.env.EMAIL_FROM,
        to: user.email,
        subject: 'New Chat Message',
        html: `<p>You have a new message: ${message}</p>`
      });
    }

    // Send push notification
    if (user.fcmToken && user.notificationPreferences?.push) {
      await admin.messaging().send({
        token: user.fcmToken,
        notification: {
          title: 'New Message',
          body: message
        }
      });
    }
  } catch (error) {
    throw new Error('Failed to send chat notifications');
  }
};

export const sendPriceAlert = async (userId, product, newPrice) => {
  try {
    const user = await User.findById(userId);
    
    if (user.notificationPreferences?.priceAlerts) {
      await transport.sendMail({
        from: process.env.EMAIL_FROM,
        to: user.email,
        subject: 'Price Alert!',
        html: `
          <h3>Price dropped for ${product.title}</h3>
          <p>New price: ₹${newPrice}</p>
          <a href="${process.env.CLIENT_URL}/products/${product._id}">View Product</a>
        `
      });
    }
  } catch (error) {
    throw new Error('Failed to send price alert');
  }
};