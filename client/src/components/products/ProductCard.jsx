import React from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/products/${product._id}`}>
        <div className="relative aspect-square">
          <img
            src={product.images[0] || '/placeholder-product.jpg'}
            alt={product.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = '/placeholder-product.jpg';
            }}
          />
          <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm">
            <HeartIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/products/${product._id}`} className="block">
          <h3 className="font-semibold text-lg mb-2 hover:text-blue-600">
            {product.title}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-green-700 font-medium">
            <CurrencyRupeeIcon className="h-5 w-5" />
            <span>{product.price.toLocaleString()}</span>
          </div>
          <span className="text-sm text-gray-500">
            {product.location}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-gray-500">
            {new Date(product.createdAt).toLocaleDateString()}
          </span>
          <span className="text-blue-600 hover:underline">
            {product.negotiations?.length || 0} offers
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;