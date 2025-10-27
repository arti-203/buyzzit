import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import ListedProducts from '../../components/products/ListedProducts';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '30px', fontSize: '28px', fontWeight: 'bold' }}>Your Profile</h1>
        
        {/* Profile Info Card */}
        <div style={{ 
          background: 'white', 
          borderRadius: '8px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
          padding: '24px', 
          marginBottom: '24px' 
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>Personal Information</h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            <div>
              <strong>Name:</strong> {user?.name || 'Demo User'}
            </div>
            <div>
              <strong>Phone:</strong> {user?.phone || 'Not provided'}
            </div>
            <div>
              <strong>Email:</strong> {user?.email || 'Not provided'}
            </div>
            <div>
              <strong>Status:</strong> <span style={{ color: '#10b981' }}>Verified</span>
            </div>
          </div>
        </div>

        {/* Listings Card */}
        <div style={{ 
          background: 'white', 
          borderRadius: '8px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
          padding: '24px' 
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>Your Listings</h2>
          <ListedProducts userId={user?._id} />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;