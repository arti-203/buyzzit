import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

const PriceSuggestion = ({ productId }) => {
  const [suggestions, setSuggestions] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const { data } = await axios.get(`/api/products/${productId}/suggestions`);
        setSuggestions(data);
      } catch (error) {
        console.error('Error fetching suggestions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, [productId]);

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Price Suggestions</h3>
      {loading ? (
        <p>Loading suggestions...</p>
      ) : suggestions ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-medium">Suggested Price:</span>
            <span className="text-blue-600 font-semibold">
              ₹{suggestions.suggestedPrice?.toFixed(2) || 'N/A'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Price Trend:</span>
            {suggestions.trend === 'up' ? (
              <div className="flex items-center text-green-600">
                <ArrowUpIcon className="h-4 w-4" />
                <span>Increasing</span>
              </div>
            ) : (
              <div className="flex items-center text-red-600">
                <ArrowDownIcon className="h-4 w-4" />
                <span>Decreasing</span>
              </div>
            )}
          </div>
          <div className="text-sm text-gray-600">
            Based on {suggestions.dataPoints} historical data points
          </div>
        </div>
      ) : (
        <p>No suggestions available</p>
      )}
    </div>
  );
};

export default PriceSuggestion;