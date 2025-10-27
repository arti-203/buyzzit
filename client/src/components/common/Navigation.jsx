import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext'; // Import the auth context

const Navigation = () => {
  const { user, logout } = useAuth(); // Get user and logout function from context

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-600">
          Buyzzit
        </Link>

        <div className="space-x-4">
          <Link
            to="/products"
            className="text-gray-600 hover:text-blue-600"
          >
            Products
          </Link>
          {user ? (
            <>
              <Link
                to="/profile"
                className="text-gray-600 hover:text-blue-600"
              >
                Profile
              </Link>
              <Link
                to="/chats"
                className="text-gray-600 hover:text-blue-600"
              >
                Chats
              </Link>
              <Link
                to="/sell" // Assuming a route for listing new products
                className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600"
              >
                Sell
              </Link>
              <button
                onClick={logout}
                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login" // Assuming a login route
              className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;