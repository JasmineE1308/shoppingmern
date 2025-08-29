import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [] });
  const [token, setToken] = useState('');
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await axios.get('/api/products');
      setProducts(res.data);
    } catch (err) { console.error(err); }
  }

  async function registerDemo() {
    try {
      await axios.post('/api/users/register', { name: 'Demo', email, password });
      alert('Registered demo user. Now login.');
    } catch (err) { console.error(err); alert('Register failed'); }
  }

  async function loginDemo() {
    try {
      const res = await axios.post('/api/users/login', { email, password });
      setToken(res.data.token);
      fetchCart(res.data.token);
      alert('Logged in (token set)');
    } catch (err) { console.error(err); alert('Login failed'); }
  }

  async function fetchCart(tkn) {
    try {
      const headers = tkn ? { Authorization: `Bearer ${tkn}` } : token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.get('/api/cart', { headers });
      setCart(res.data);
    } catch (err) { console.error(err); setCart({ items: [] }); }
  }

  async function addToCart(productId) {
    try {
      if (!token) return alert('Login first (use demo credentials)');
      await axios.post('/api/cart', { productId, qty: 1 }, { headers: { Authorization: `Bearer ${token}` } });
      fetchCart();
    } catch (err) { console.error(err); alert('Add to cart failed'); }
  }

  async function removeFromCart(productId) {
    try {
      await axios.delete(`/api/cart/${productId}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchCart();
    } catch (err) { console.error(err); }
  }

  async function placeOrder() {
    try {
      await axios.post('/api/orders', {}, { headers: { Authorization: `Bearer ${token}` } });
      alert('Order placed');
      fetchCart();
    } catch (err) { console.error(err); alert('Place order failed'); }
  }

  return (
    <div className="app">
      <header><h1>MERN Shopping Cart</h1></header>
      <div className="auth">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password" />
        <button onClick={registerDemo}>Register Demo</button>
        <button onClick={loginDemo}>Login</button>
        <button onClick={()=>{ setToken(''); setCart({items:[]}); alert('Logged out'); }}>Logout</button>
      </div>

      <main>
        <section className="products">
          <h2>Products</h2>
          <div className="grid">
            {products.map(p => (
              <div className="card" key={p._id}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <p>₹ {p.price.toFixed(2)}</p>
                <p>Stock: {p.countInStock}</p>
                <button onClick={() => addToCart(p._id)}>Add to cart</button>
              </div>
            ))}
          </div>
        </section>

        <aside className="cart">
          <h2>Cart</h2>
          {(!cart || cart.items.length===0) ? <p>No items</p> : (
            <div>
              {cart.items.map(i => (
                <div key={i.product._id} className="cart-item">
                  <strong>{i.product.title}</strong>
                  <p>Qty: {i.qty}</p>
                  <p>Price: ₹ {(i.product.price * i.qty).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(i.product._id)}>Remove</button>
                </div>
              ))}
              <button onClick={placeOrder}>Place Order</button>
            </div>
          )}
        </aside>
      </main>

      <footer>Demo • MERN Shopping Cart</footer>
    </div>
  );
}

export default App;
