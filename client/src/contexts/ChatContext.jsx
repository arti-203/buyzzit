// import { createContext, useState, useEffect, useRef, useContext } from "react";
// import axios from 'axios';
// import { io } from 'socket.io-client';

// const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [activeChat, setActiveChat] = useState(null);
//   const [chats, setChats] = useState([]);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const socket = useRef();

//   useEffect(() => {
//     socket.current = io(import.meta.env.VITE_SOCKET_SERVER);
    
//     // Load initial chats
//     axios.get('/api/chats')
//       .then(res => {
//         setChats(res.data);
//         setUnreadCount(res.data.reduce((acc, chat) => acc + chat.unreadCount, 0));
//       });

//     // Handle new messages
//     socket.current.on('newMessage', (message) => {
//       setChats(prev => prev.map(chat => 
//         chat._id === message.chat ? 
//           { ...chat, lastMessage: message, unreadCount: chat.unreadCount + 1 } : 
//           chat
//       ));
//     });

//     return () => socket.current.disconnect();
//   }, []);

//   return (
//     <ChatContext.Provider value={{ 
//       activeChat,
//       setActiveChat,
//       chats,
//       unreadCount,
//       socket: socket.current
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };

// export const useChat = () => useContext(ChatContext);

import { createContext, useState, useEffect, useRef, useContext } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [activeChat, setActiveChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const socket = useRef(null);

  useEffect(() => {
    // ✅ Connect socket safely
    try {
      socket.current = io(import.meta.env.VITE_SOCKET_SERVER, {
        transports: ["websocket", "polling"],
      });
    } catch (err) {
      console.error("Socket connection failed:", err);
    }

    // ✅ Load initial chats safely
    axios
      .get("/api/chats")
      .then((res) => {
        const data = res.data;

        if (Array.isArray(data)) {
          setChats(data);
          setUnreadCount(
            data.reduce((acc, chat) => acc + (chat.unreadCount || 0), 0)
          );
        } else if (data?.chats && Array.isArray(data.chats)) {
          setChats(data.chats);
          setUnreadCount(
            data.chats.reduce((acc, chat) => acc + (chat.unreadCount || 0), 0)
          );
        } else {
          setChats([]);
          setUnreadCount(0);
          console.warn("Unexpected chats response:", data);
        }
      })
      .catch((err) => {
        console.error("Failed to load chats:", err);
        setChats([]);
      });

    // ✅ Handle new messages safely
    socket.current?.on("newMessage", (message) => {
      setChats((prev) =>
        prev.map((chat) =>
          chat._id === message.chat
            ? {
                ...chat,
                lastMessage: message,
                unreadCount: (chat.unreadCount || 0) + 1,
              }
            : chat
        )
      );
    });

    return () => {
      socket.current?.disconnect();
    };
  }, []);

  return (
    <ChatContext.Provider
      value={{
        activeChat,
        setActiveChat,
        chats,
        unreadCount,
        socket: socket.current,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
