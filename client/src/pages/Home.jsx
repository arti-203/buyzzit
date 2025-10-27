
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import ProductCard from "../components/products/ProductCard";
// import SearchBar from "../components/common/SearchBar";
// import CategoryFilter from "../components/common/CategoryFilter";
// import Navigation from "../components/common/Navigation";

// const Home = () => {
//   const [products, setProducts] = useState([]); // always an array
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [filters, setFilters] = useState({
//     search: "",
//     category: "all",
//     minPrice: "",
//     maxPrice: "",
//   });

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const { data } = await axios.get("/api/products", { params: filters });

//         // ✅ Ensure data is an array
//         if (Array.isArray(data)) {
//           setProducts(data);
//         } else if (data?.products && Array.isArray(data.products)) {
//           setProducts(data.products);
//         } else {
//           setProducts([]);
//           console.warn("Unexpected products response:", data);
//         }
//       } catch (err) {
//         setError("Failed to load products");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [filters]);

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <Navigation />

//       {/* Filters */}
//       <div className="mb-8 space-y-4">
//         <SearchBar
//           onSearch={(query) =>
//             setFilters((prev) => ({ ...prev, search: query }))
//           }
//         />

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <CategoryFilter
//             selected={filters.category}
//             onSelect={(category) =>
//               setFilters((prev) => ({ ...prev, category }))
//             }
//           />

//           <div className="flex gap-4">
//             <input
//               type="number"
//               placeholder="Min price"
//               className="p-2 border rounded w-full"
//               onChange={(e) =>
//                 setFilters((prev) => ({
//                   ...prev,
//                   minPrice: e.target.value ? Number(e.target.value) : "",
//                 }))
//               }
//             />
//             <input
//               type="number"
//               placeholder="Max price"
//               className="p-2 border rounded w-full"
//               onChange={(e) =>
//                 setFilters((prev) => ({
//                   ...prev,
//                   maxPrice: e.target.value ? Number(e.target.value) : "",
//                 }))
//               }
//             />
//           </div>
//         </div>
//       </div>

//       {/* Error */}
//       {error && <p className="text-red-500 text-center mb-4">{error}</p>}

//       {/* Loading Skeleton */}
//       {loading ? (
//         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//           {[...Array(6)].map((_, i) => (
//             <div
//               key={i}
//               className="bg-gray-200 animate-pulse h-64 rounded-lg"
//             />
//           ))}
//         </div>
//       ) : (
//         <>
//           {/* Products */}
//           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//             {products.map((product) => (
//               <ProductCard key={product._id || product.id} product={product} />
//             ))}
//           </div>

//           {/* No Results */}
//           {products.length === 0 && (
//             <div className="text-center py-12">
//               <p className="text-gray-500 mb-4">
//                 No products found matching your criteria
//               </p>
//               <Link
//                 to="/products/new"
//                 className="inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
//               >
//                 List a Product
//               </Link>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default Home;




// client/src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { productService } from '../services/products';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts(filters);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
      // For demo, show some mock products
      setProducts(mockProducts);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <a href="/" className="logo">Buyzzit</a>
            <div className="nav-links">
              <a href="/products" className="nav-link">Products</a>
              <a href="/profile" className="nav-link">Profile</a>
              <a href="/chats" className="nav-link">Chats</a>
              <button className="sell-btn">SELL</button>
              <a href="/logout" className="nav-link">Logout</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Buy & Sell Everything</h1>
          <p>Find great deals on new and used items</p>
        </div>
      </section>

      <div className="container">
        {/* Search Section */}
        <section className="search-section">
          <form onSubmit={handleSearch}>
            <div className="search-grid">
              <div>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>
                  Search products
                </label>
                <input
                  type="text"
                  className="search-input"
                  placeholder="What are you looking for?"
                  value={filters.search}
                  onChange={(e) => setFilters({...filters, search: e.target.value})}
                  style={{width: '100%'}}
                />
              </div>
              
              <div>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>
                  Category
                </label>
                <select 
                  className="category-select"
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                  style={{width: '100%'}}
                >
                  <option value="">All Categories</option>
                  <option value="electronics">Electronics</option>
                  <option value="furniture">Furniture</option>
                  <option value="vehicles">Vehicles</option>
                  <option value="property">Property</option>
                  <option value="fashion">Fashion</option>
                </select>
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>
                  Min price
                </label>
                <input
                  type="number"
                  className="price-input"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                  style={{width: '100%'}}
                />
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>
                  Max price
                </label>
                <input
                  type="number"
                  className="price-input"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                  style={{width: '100%'}}
                />
              </div>

              <button type="submit" className="search-btn">
                Search
              </button>
            </div>
          </form>
        </section>

        {/* Products Grid */}
        {loading ? (
          <div style={{textAlign: 'center', padding: '40px'}}>
            <p>Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <section className="products-grid">
            {products.map(product => (
              <div key={product._id} className="product-card">
                <div className="product-image">
                  {product.images && product.images.length > 0 ? (
                    <img 
                      src={product.images[0]} 
                      alt={product.title}
                      style={{width: '100%', height: '100%', objectFit: 'cover'}}
                    />
                  ) : (
                    <span>📷 No Image</span>
                  )}
                </div>
                <div className="product-info">
                  <div className="product-price">₹{product.price}</div>
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-location">Mumbai, Maharashtra</div>
                </div>
              </div>
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <h3>No products found matching your criteria</h3>
            <p>Try adjusting your search filters or browse different categories</p>
            <button className="sell-btn" style={{fontSize: '18px', padding: '12px 32px'}}>
              List a Product
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Mock data for demonstration
const mockProducts = [
  {
    _id: '1',
    title: 'iPhone 13 Pro Max - 256GB',
    price: 75000,
    category: 'electronics',
    images: [],
    location: 'Mumbai'
  },
  {
    _id: '2',
    title: 'Samsung Galaxy S23 Ultra',
    price: 85000,
    category: 'electronics',
    images: [],
    location: 'Delhi'
  },
  {
    _id: '3',
    title: 'MacBook Air M2 2023',
    price: 110000,
    category: 'electronics',
    images: [],
    location: 'Bangalore'
  },
  {
    _id: '4',
    title: 'Sony WH-1000XM4 Headphones',
    price: 22000,
    category: 'electronics',
    images: [],
    location: 'Chennai'
  },
  {
    _id: '5',
    title: 'Leather Sofa Set - 3+1+1',
    price: 45000,
    category: 'furniture',
    images: [],
    location: 'Pune'
  },
  {
    _id: '6',
    title: 'Office Desk - Wooden',
    price: 12000,
    category: 'furniture',
    images: [],
    location: 'Hyderabad'
  }
];