// // src/components/products/ListedProducts.jsx
// import React from 'react';
// import ProductCard from './ProductCard';

// const ListedProducts = ({ products }) => {
//   return (
//     <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//       {products.map(product => (
//         <ProductCard key={product._id} product={product} />
//       ))}
//     </div>
//   );
// };

// export default ListedProducts;

import React, { useState, useEffect } from 'react';

const ListedProducts = ({ userId }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching user's products
    const fetchUserProducts = async () => {
      try {
        setLoading(true);
        // Mock data for user's products
        const userProducts = [
          {
            _id: '1',
            title: 'iPhone 13 Pro Max - 256GB',
            price: 75000,
            category: 'electronics',
            status: 'active',
            createdAt: new Date()
          },
          {
            _id: '2', 
            title: 'MacBook Air M2 2023',
            price: 110000,
            category: 'electronics',
            status: 'active',
            createdAt: new Date()
          }
        ];
        setProducts(userProducts);
      } catch (error) {
        console.error('Error fetching user products:', error);
        setProducts([]); // Ensure products is always an array
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserProducts();
    } else {
      setLoading(false);
      setProducts([]);
    }
  }, [userId]);

  if (loading) {
    return <div>Loading your products...</div>;
  }

  if (!products || products.length === 0) {
    return (
      <div>
        <p style={{ color: '#7d7d7d', textAlign: 'center', padding: '20px' }}>
          You haven't listed any products yet.
        </p>
      </div>
    );
  }

  return (
    <div>
      {products.map(product => (
        <div 
          key={product._id}
          style={{
            border: '1px solid #e4e4e4',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>{product.title}</h3>
            <p style={{ margin: '0', color: '#002f34', fontWeight: '600' }}>₹{product.price}</p>
            <p style={{ margin: '4px 0 0 0', color: '#7d7d7d', fontSize: '14px' }}>
              {product.category} • {product.status}
            </p>
          </div>
          <div>
            <button 
              style={{
                padding: '8px 16px',
                border: '1px solid #002f34',
                background: 'white',
                color: '#002f34',
                borderRadius: '4px',
                cursor: 'pointer',
                marginRight: '8px'
              }}
            >
              Edit
            </button>
            <button 
              style={{
                padding: '8px 16px',
                border: '1px solid #dc2626',
                background: 'white',
                color: '#dc2626',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListedProducts;