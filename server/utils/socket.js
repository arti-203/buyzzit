import { Server } from 'socket.io';

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket) => {
    socket.on('joinChat', (chatId) => {
      socket.join(chatId);
    });

    socket.on('sendMessage', (message) => {
      io.to(message.chatId).emit('newMessage', message);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });
};

export const getIO = () => io;