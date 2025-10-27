import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../services/api'; // Assuming your configured axios instance
import { formatDistanceToNow } from 'date-fns';

const ChatList = () => {
  const [chats, setChats] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const res = await axios.get('/api/chats'); // Consistent API endpoint
        setChats(res.data);
      } catch (err) {
        console.error('Error fetching chats:', err);
        // Optionally set an error state to display a message to the user
      }
    };

    fetchChats();
  }, []);

  const filteredChats = chats.filter(chat =>
    chat.product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Search chats..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      {filteredChats.map(chat => (
        <Link
          key={chat._id}
          to={`/chats/${chat._id}`} // Ensure this route is defined in App.jsx
          className="flex items-center p-4 border rounded hover:bg-gray-50 transition-colors"
        >
          <img
            src={chat.product.images[0]}
            alt={chat.product.title}
            className="w-16 h-16 object-cover rounded"
          />
          <div className="ml-4 flex-1">
            <h3 className="font-semibold">{chat.product.title}</h3>
            <p className="text-gray-600 text-sm">
              {chat.lastMessage?.content || 'No messages yet'}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {formatDistanceToNow(new Date(chat.updatedAt), { addSuffix: true })}
            </p>
          </div>
          {chat.unreadCount > 0 && (
            <span className="bg-red-500 text-white rounded-full px-2 py-1 text-xs">
              {chat.unreadCount}
            </span>
          )}
        </Link>
      ))}
    </div>
  );
};

export default ChatList;