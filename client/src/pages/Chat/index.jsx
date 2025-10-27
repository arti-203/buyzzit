// import React from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import ProfileForm from '../../components/profile/ProfileForm';
// import ListedProducts from '../../components/products/ListedProducts';

// const ProfilePage = () => {
//   const { user } = useAuth();

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="max-w-3xl mx-auto">
//         <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
        
//         <div className="bg-white rounded-lg shadow-md p-6 mb-8">
//           <ProfileForm user={user} />
//         </div>

//         <div className="bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-xl font-semibold mb-4">Your Listings</h2>
//           <ListedProducts userId={user?._id} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;


import React from 'react';

const ChatPage = () => {
  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div style={{ 
        background: 'white', 
        padding: '30px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <h1 style={{ marginBottom: '20px' }}>Your Chats</h1>
        <div style={{ 
          border: '1px solid #e4e4e4', 
          borderRadius: '8px', 
          padding: '20px',
          textAlign: 'center',
          color: '#7d7d7d'
        }}>
          <p>No active chats yet.</p>
          <p>Start a conversation by contacting sellers about their products!</p>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;