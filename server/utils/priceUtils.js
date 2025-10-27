export const calculatePriceTrend = (priceHistory) => {
    if (priceHistory.length < 2) return 'stable';
    
    const firstPrice = priceHistory[0].price;
    const lastPrice = priceHistory[priceHistory.length - 1].price;
    
    if (lastPrice > firstPrice) return 'up';
    if (lastPrice < firstPrice) return 'down';
    return 'stable';
  };
  
  export const generatePriceSuggestion = (priceHistory) => {
    if (priceHistory.length === 0) return null;
    
    const prices = priceHistory.map(entry => entry.price);
    const average = prices.reduce((sum, price) => sum + price, 0) / prices.length;
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    
    return {
      suggestedPrice: Math.round(average * 100) / 100,
      priceRange: [min, max],
      trend: calculatePriceTrend(priceHistory)
    };
  };
  
  export const formatPrice = (price, currency = '₹') => {
    return `${currency}${price.toLocaleString('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    })}`;
  };
  
  export const validatePriceRange = (min, max) => {
    if (min && max && min > max) {
      throw new Error('Minimum price cannot be greater than maximum price');
    }
  };
  
  export const isPriceWithinThreshold = (originalPrice, newPrice, threshold = 0.2) => {
    const difference = Math.abs(originalPrice - newPrice);
    const percentage = difference / originalPrice;
    return percentage <= threshold;
  };
  
  export const createPriceRanges = () => {
    return [
      { label: 'Under ₹1000', min: 0, max: 1000 },
      { label: '₹1000 - ₹5000', min: 1000, max: 5000 },
      { label: '₹5000 - ₹10000', min: 5000, max: 10000 },
      { label: 'Over ₹10000', min: 10000, max: Infinity }
    ];
  };