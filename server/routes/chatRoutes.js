import express from 'express';
import {
  getChats,
  getChatById,
  sendMessage,
  deleteChat
} from '../controllers/chatController.js';
import authMiddleware from '../middlewares/auth.js';
import {
  validateMongoId,
  validateChatMessage
} from '../middlewares/validation.js';

const router = express.Router();

// Apply authentication middleware to all chat routes
router.use(authMiddleware);

// @desc    Get all user chats
// @route   GET /api/chats
// @access  Private
router.get('/', getChats);

// @desc    Get single chat
// @route   GET /api/chats/:id
// @access  Private
router.get('/:id', validateMongoId, getChatById);

// @desc    Send message in chat
// @route   POST /api/chats/:id/messages
// @access  Private
router.post('/:id/messages', 
  validateMongoId,
  validateChatMessage,
  sendMessage
);

// @desc    Delete chat
// @route   DELETE /api/chats/:id
// @access  Private
router.delete('/:id', validateMongoId, deleteChat);

export default router;