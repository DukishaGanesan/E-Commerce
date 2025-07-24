import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "../styles/Home.css";
import { jwtDecode } from 'jwt-decode';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [purchasedItems, setPurchasedItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const role = localStorage.getItem('role');
  const username = localStorage.getItem('username');
  const token = localStorage.getItem('token');

  let email = '';
  try {
    const decoded = jwtDecode(token);
    email = decoded.email;
  } catch (err) {
    console.error("Token decode failed", err);
  }

  // Fetch products from server
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  const handleBuy = async (product) => {
    try {
      const res = await axios.post('http://localhost:5000/api/orders', {
        user: username,
        admin: 'admin@gmail.com',
        productId: product._id,
        productName: product.name,
        price: product.price
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      

      alert(`Order placed for ${product.name}`);

      // Add item to purchased list
      setPurchasedItems((prevItems) => [...prevItems, product]);
      setTotalAmount((prevTotal) => prevTotal + product.price);

      // Reduce stock count visually
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p._id === product._id ? { ...p, stock: p.stock - 1 } : p
        )
      );
    } catch (err) {
      alert('Failed to place order');
    }
  };

  return (
    <div className="product-list-container">
      <h2>Available Products</h2>

      {/* Show total amount only to users */}
      {role === 'user' && (
        <div style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
          Total Amount Spent: ₹{totalAmount}
        </div>
      )}

      <div className="product-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <h3>{p.name}</h3>
            <img
              src={p.image}
              alt={p.name}
              className="product-image"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/150";
              }}
            />
            <p className="product-desc">{p.description}</p>
            <p className="product-price">₹{p.price}</p>
            {p.stock !== undefined && <p className="stock-count">Stock: {p.stock}</p>}
            {role === 'user' && (
              <button
                className="buy-button"
                onClick={() => handleBuy(p)}
                disabled={p.stock === 0}
              >
                {p.stock === 0 ? "Out of Stock" : "Buy"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
