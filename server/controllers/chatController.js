import Chat from '../models/Chat.js';
import { getIO } from '../utils/socket.js';




export const getChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      $or: [{ buyer: req.user.id }, { seller: req.user.id }]
    })
      .populate('product', 'title price images')
      .populate('buyer seller', 'name phone')
      .sort('-updatedAt');

    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch chats' });
  }
};

export const getChatById = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.id,
      $or: [{ buyer: req.user.id }, { seller: req.user.id }]
    })
      .populate('product', 'title price images')
      .populate('buyer seller', 'name phone');

    if (!chat) return res.status(404).json({ error: 'Chat not found' });
    
    // Mark messages as read
    chat.messages.forEach(msg => {
      if (msg.sender.toString() !== req.user.id.toString()) {
        msg.read = true;
      }
    });
    await chat.save();

    res.json(chat);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch chat' });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);
    if (!chat) return res.status(404).json({ error: 'Chat not found' });

    const newMessage = {
      sender: req.user.id,
      content: req.body.content,
      priceProposal: req.body.priceProposal
    };

    chat.messages.push(newMessage);
    chat.lastMessage = newMessage;
    
    // Update unread count for receiver
    const receiver = [chat.buyer, chat.seller].find(
      id => id.toString() !== req.user.id.toString()
    );
    chat.unreadCount += 1;

    const savedChat = await chat.save();
    
    // Send real-time update
    getIO().to(chat.id).emit('newMessage', newMessage);
    
    // Send notification
    await sendChatNotification(receiver, newMessage.content);

    res.status(201).json(savedChat);
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
};

export const deleteChat = async (req, res) => {
  try {
    const chat = await Chat.findOneAndDelete({
      _id: req.params.id,
      $or: [{ buyer: req.user.id }, { seller: req.user.id }]
    });

    if (!chat) return res.status(404).json({ error: 'Chat not found' });
    res.json({ message: 'Chat deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete chat' });
  }
};