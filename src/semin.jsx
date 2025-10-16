import React, { useState } from "react";

const ProductList = () => {
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 20, category: "Stationery" },
    { name: "Laptop", price: 60000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Electronics" },
    { name: "School Bag", price: 800, category: "Bags" },
    { name: "Handbag", price: 1200, category: "Bags" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Product List with Category Filter</h2>

      <label htmlFor="category">Category: </label>
      <select
        id="category"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Stationery">Stationery</option>
        <option value="Bags">Bags</option>
        <option value="Electronics">Electronics</option>
      </select>

      <ul style={{ marginTop: "20px" }}>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            {product.name} – ₹{product.price} ({product.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
