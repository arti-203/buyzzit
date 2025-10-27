// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './contexts/AuthContext';
// import { ChatProvider } from './contexts/ChatContext';
// import Home from './pages/Home';
// import ProductDetails from './pages/Product/Details';
// import ProductListing from './pages/Product/Listing';
// import ProfilePage from './pages/Profile';
// import ChatPage from './pages/Chat';
// import Navigation from './components/common/Navigation';

// const App = () => {
//   return (
//     <Router>
//       <AuthProvider>
//         <ChatProvider>
//           <div className="min-h-screen bg-gray-50">
//             <Navigation />
            
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/products/new" element={<ProductListing />} />
//               <Route path="/products/:id" element={<ProductDetails />} />
//               <Route path="/profile" element={<ProfilePage />} />
//               <Route path="/chats" element={<ChatPage />} />
//               <Route path="/chats/:chatId" element={<ChatPage />} />
//             </Routes>
//           </div>
//         </ChatProvider>
//       </AuthProvider>
//     </Router>
//   );
// };

// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ChatProvider } from './contexts/ChatContext';
import Home from './pages/Home';
import ProductDetails from './pages/Product/Details';
import ProductListing from './pages/Product/Listing';
import ProfilePage from './pages/Profile';
import ChatPage from './pages/Chat';
import Login from './pages/Login';
import Navigation from './components/common/Navigation';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <ChatProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/products/new" element={<ProductListing />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/chats" element={<ChatPage />} />
              <Route path="/chats/:chatId" element={<ChatPage />} />
            </Routes>
          </div>
        </ChatProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;