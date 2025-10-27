import React from 'react';

const CategoryFilter = ({ selectedCategory, onSelect }) => {
  const categories = ['electronics', 'furniture', 'vehicles', 'property'];

  return (
    <select
      value={selectedCategory}
      onChange={(e) => onSelect(e.target.value)}
      className="w-full p-2 border rounded-lg bg-white"
    >
      <option value="all">All Categories</option>
      {categories.map(category => (
        <option key={category} value={category}>
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;