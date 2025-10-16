import React, { useState } from 'react';

const products = [
  { name: 'Notebook', price: 5, category: 'Stationery' },
  { name: 'Pen', price: 2, category: 'Stationery' },
  { name: 'Backpack', price: 25, category: 'Bags' },
  { name: 'Headphones', price: 50, category: 'Electronics' },
];

const categories = ['All', 'Stationery', 'Bags', 'Electronics'];

function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <div>
      <h2>Product List</h2>
      <select onChange={e => setSelectedCategory(e.target.value)}>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <ul>
        {filteredProducts.map((product, idx) => (
          <li key={idx}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
