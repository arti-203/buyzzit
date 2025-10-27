// client/src/components/common/ImagePlaceholder.jsx
export const ImagePlaceholder = ({ category, className = '' }) => {
  const getPlaceholderIcon = (category) => {
    switch(category) {
      case 'electronics': return '📱';
      case 'furniture': return '🛋️';
      case 'vehicles': return '🚗';
      case 'property': return '🏠';
      case 'fashion': return '👕';
      default: return '📦';
    }
  };

  return (
    <div className={`product-image ${className}`}>
      <span style={{fontSize: '48px'}}>{getPlaceholderIcon(category)}</span>
    </div>
  );
};