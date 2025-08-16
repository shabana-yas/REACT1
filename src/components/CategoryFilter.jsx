import React from 'react';

const CategoryFilter = ({ handleFilter, category }) => {
  const categories = ['electronics', 'jewelery', "men's clothing", "women's clothing"];

  return (
    <div className="mb-4">
      <select value={category} onChange={(e) => handleFilter(e.target.value)} className="p-2 border border-gray-400 rounded-md">
        <option value="">All</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
