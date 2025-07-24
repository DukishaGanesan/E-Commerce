import { useState } from 'react';
import axios from 'axios';
import React from 'react';
import "../styles/AddProduct.css";

function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    image: '',
    stock: '' 
  });

  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        'http://localhost:5000/api/products',
        product,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      alert('✅ Product added successfully');
      
      setProduct({ name: '', description: '', category: '', price: '', image: '', stock: '' });
    } catch (err) {
      console.error(err);
      alert('❌ Failed to add product');
    }
  };

 
  if (role !== 'admin') {
    return <p>🔒 Only admins can add products.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="add-product-form">
      <input name="name" placeholder="Name" value={product.name} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={product.description} onChange={handleChange} />
      <input name="category" placeholder="Category" value={product.category} onChange={handleChange} />
      <input name="price" placeholder="Price" type="number" value={product.price} onChange={handleChange} />
      <input name="image" placeholder="Image URL" value={product.image} onChange={handleChange} />
      <input name="stock" placeholder="Stock" type="number" value={product.stock} onChange={handleChange} />
      <button type="submit">➕ Add Product</button>
    </form>
  );
}

export default AddProduct;
