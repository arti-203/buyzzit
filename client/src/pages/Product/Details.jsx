import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductImages from '../../components/products/ProductImages';
import PriceHistory from '../../components/products/PriceHistory';
import PriceSuggestion from '../../components/products/PriceSuggestion';
import ChatButton from '../../components/chat/ChatButton';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <ProductImages images={product.images} />
        </div>
        
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-2xl text-green-600">₹{product.price.toLocaleString()}</p>
          
          <div className="prose max-w-none">
            <p>{product.description}</p>
          </div>

          <div className="space-y-4">
            <PriceSuggestion productId={id} />
            <PriceHistory productId={id} />
          </div>

          <div className="border-t pt-4">
            <ChatButton productId={id} sellerId={product.seller._id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;