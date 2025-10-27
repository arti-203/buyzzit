// import api from './api';

// export const fetchProducts = async (filters) => {
//   const response = await api.get('/products', { params: filters });
//   return response.data;
// };

// export const createProduct = async (productData) => {
//   const response = await api.post('/products', productData);
//   return response.data;
// };

// export const getProductDetails = async (id) => {
//   const response = await api.get(`/products/${id}`);
//   return response.data;
// };

// export const updateProductPrice = async (id, newPrice) => {
//   const response = await api.patch(`/products/${id}/price`, { price: newPrice });
//   return response.data;
// };

import API from './api.js';

export const productService = {
  // Get all products
  getProducts: async (filters = {}) => {
    try {
      const response = await API.get('/products', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      // Return mock data for now since backend might not be ready
      return getMockProducts();
    }
  },

  // Get single product
  getProduct: async (id) => {
    try {
      const response = await API.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  },

  // Create new product
  createProduct: async (productData) => {
    try {
      const response = await API.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Update product
  updateProduct: async (id, productData) => {
    try {
      const response = await API.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  // Delete product
  deleteProduct: async (id) => {
    try {
      const response = await API.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
};

// Mock data for development
const getMockProducts = () => {
  return [
    {
      _id: '1',
      title: 'iPhone 13 Pro Max - 256GB',
      price: 75000,
      category: 'electronics',
      description: 'Like new condition, used for 6 months',
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=300&h=200&fit=crop'
      ],
      location: 'Mumbai, Maharashtra',
      createdAt: new Date()
    },
    {
      _id: '2',
      title: 'Samsung Galaxy S23 Ultra',
      price: 85000,
      category: 'electronics',
      description: 'Brand new, sealed pack',
      images: [
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=200&fit=crop'
      ],
      location: 'Delhi',
      createdAt: new Date()
    },
    {
      _id: '3',
      title: 'MacBook Air M2 2023',
      price: 110000,
      category: 'electronics',
      description: '8GB RAM, 256GB SSD, perfect condition',
      images: [
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=200&fit=crop'
      ],
      location: 'Bangalore',
      createdAt: new Date()
    },
    {
      _id: '4',
      title: 'Sony WH-1000XM4 Headphones',
      price: 22000,
      category: 'electronics',
      description: 'Noise cancelling, excellent sound quality',
      images: [
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=200&fit=crop'
      ],
      location: 'Chennai',
      createdAt: new Date()
    },
    {
      _id: '5',
      title: 'Leather Sofa Set - 3+1+1',
      price: 45000,
      category: 'furniture',
      description: 'Brown leather, comfortable seating',
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop'
      ],
      location: 'Pune',
      createdAt: new Date()
    },
    {
      _id: '6',
      title: 'Office Desk - Wooden',
      price: 12000,
      category: 'furniture',
      description: 'Spacious working area, sturdy build',
      images: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=200&fit=crop'
      ],
      location: 'Hyderabad',
      createdAt: new Date()
    }
  ];
};