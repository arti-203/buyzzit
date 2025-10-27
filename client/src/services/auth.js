// import api from './api';

// export const loginWithOTP = async (phone, otp) => {
//   const response = await api.post('/auth/verify-otp', { phone, otp });
//   return response.data;
// };

// export const getProfile = async () => {
//   const response = await api.get('/auth/profile');
//   return response.data;
// };

// export const updateProfile = async (data) => {
//   const response = await api.put('/auth/profile', data);
//   return response.data;
// };


import API from './api.js';

export const authService = {
  // Login with phone/OTP
  login: async (phone) => {
    try {
      const response = await API.post('/auth/login', { phone });
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Verify OTP
  verifyOtp: async (phone, otp) => {
    try {
      const response = await API.post('/auth/verify-otp', { phone, otp });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.error('OTP verification error:', error);
      throw error;
    }
  },

  // Get current user profile
  getProfile: async () => {
    try {
      const response = await API.get('/auth/profile');
      return response.data;
    } catch (error) {
      console.error('Profile fetch error:', error);
      throw error;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};