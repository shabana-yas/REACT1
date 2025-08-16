import React from 'react';


const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-md rounded-md p-4">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-4" />
      <h2 className="text-lg font-bold mb-2">{product.name}</h2>
      <p className="text-gray-600 mb-2">${product.price}</p>
      <p className="text-gray-600">{product.category}</p>
    </div>
  );
};

export default ProductCard;