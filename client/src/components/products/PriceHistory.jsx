import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, registerables } from 'chart.js';

// Register chart components
ChartJS.register(...registerables);

const PriceHistory = ({ productId }) => {
  const [priceHistory, setPriceHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPriceHistory = async () => {
      try {
        const { data } = await axios.get(`/api/products/${productId}/price-history`);
        setPriceHistory(data);
      } catch (error) {
        console.error('Error fetching price history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPriceHistory();
  }, [productId]);

  const chartData = {
    labels: priceHistory.map(entry => new Date(entry.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Price History',
        data: priceHistory.map(entry => entry.price),
        borderColor: 'rgb(59, 130, 246)',
        tension: 0.1,
      },
    ],
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Price History</h3>
      {loading ? (
        <p>Loading price history...</p>
      ) : priceHistory.length > 0 ? (
        <div className="h-64">
          <Line 
            data={chartData}
            options={{ responsive: true, maintainAspectRatio: false }}
          />
        </div>
      ) : (
        <p>No price history available</p>
      )}
    </div>
  );
};

export default PriceHistory;