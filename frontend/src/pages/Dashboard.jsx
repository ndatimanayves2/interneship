import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ productName: '', price: '', description: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products/getAllProducts');
      setProducts(data);
    } catch {
      setError('Failed to load products');
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products/createProduct', { ...form, price: Number(form.price) });
      setForm({ productName: '', price: '', description: '' });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create product');
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/products/deleteProduct/${id}`);
    fetchProducts();
  };

  const logout = () => { localStorage.removeItem('token'); navigate('/'); };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Products</h2>
        <div>
          <button onClick={() => navigate('/shops')} className="btn-secondary">Shops</button>
          <button onClick={() => navigate('/orders')} className="btn-secondary">Orders</button>
          <button onClick={logout} className="btn-danger">Logout</button>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleCreate} className="inline-form">
        <input placeholder="Product Name" value={form.productName}
          onChange={e => setForm({ ...form, productName: e.target.value })} required />
        <input placeholder="Price" type="number" value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })} required />
        <input placeholder="Description" value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} />
        <button type="submit">Add Product</button>
      </form>
      <table>
        <thead><tr><th>Name</th><th>Price</th><th>Description</th><th>Actions</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.productName}</td>
              <td>${p.price}</td>
              <td>{p.description}</td>
              <td><button onClick={() => handleDelete(p.id)} className="btn-danger">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
