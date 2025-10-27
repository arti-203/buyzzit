import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import axios from '../../services/api'; // Assuming your configured axios instance
import { format } from 'date-fns';
import { useParams } from 'react-router-dom'; // Import useParams

const ChatWindow = () => {
  const { chatId } = useParams(); // Get chatId from the route parameters
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const socket = useRef();
  const bottomRef = useRef(null);

  useEffect(() => {
    socket.current = io(import.meta.env.VITE_SOCKET_SERVER);

    // Join chat room
    socket.current.emit('joinChat', chatId);

    // Load message history
    const fetchMessages = async () => {
      try {
        const res = await axios.get(`/api/chats/${chatId}/messages`); // Dynamic API endpoint
        setMessages(res.data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };
    fetchMessages();

    // Message listener
    socket.current.on('newMessage', message => {
      setMessages(prev => [...prev, message]);
    });

    // Typing indicator
    socket.current.on('typing', () => setIsTyping(true));
    socket.current.on('stopTyping', () => setIsTyping(false));

    return () => {
      socket.current.disconnect();
    };
  }, [chatId]); // Re-run effect when chatId changes

  const sendMessage = () => {
    if (newMessage.trim()) {
      socket.current.emit('sendMessage', {
        chatId,
        content: newMessage
      });
      setNewMessage('');
    }
  };

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-[600px] border rounded-lg p-4">
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {messages.map(message => (
          <div key={message._id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] p-3 rounded-lg ${message.sender === 'me' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}>
              <p>{message.content}</p>
              <p className="text-xs mt-1 opacity-70">
                {format(new Date(message.createdAt), 'HH:mm')}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="border-t pt-4">
        {isTyping && <p className="text-sm text-gray-500 mb-2">Someone is typing...</p>}
        <div className="flex gap-2">
          <input
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              socket.current.emit(e.target.value ? 'typing' : 'stopTyping', chatId);
            }}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 p-2 border rounded"
            placeholder="Type your message..."
          />
          <button
            onClick={sendMessage}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;