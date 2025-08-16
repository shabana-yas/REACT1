import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';




const App = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      });
  }, []);

 const handleFilter = (category) => {
    setCategory(category);
    if (category === '') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((product) => product.category === category));
    }
  };

  return (
    <div className="container mx-auto p-4">
      <CategoryFilter handleFilter={handleFilter} category={category} />
      <ProductList products={filteredProducts} />
    </div>
  );
};

export default App;

