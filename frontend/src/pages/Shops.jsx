import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Shops() {
  const [shops, setShops] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', location: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchShops = async () => {
    try {
      const { data } = await api.get('/shop/getAllShops');
      setShops(data);
    } catch { setError('Failed to load shops'); }
  };

  useEffect(() => { fetchShops(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/shop/createShop', form);
      setForm({ name: '', description: '', location: '' });
      fetchShops();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create shop');
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/shop/deleteShop/${id}`);
    fetchShops();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Shops</h2>
        <div>
          <button onClick={() => navigate('/dashboard')} className="btn-secondary">Products</button>
          <button onClick={() => navigate('/orders')} className="btn-secondary">Orders</button>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleCreate} className="inline-form">
        <input placeholder="Shop Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Description" value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} />
        <input placeholder="Location" value={form.location}
          onChange={e => setForm({ ...form, location: e.target.value })} />
        <button type="submit">Add Shop</button>
      </form>
      <table>
        <thead><tr><th>Name</th><th>Description</th><th>Location</th><th>Actions</th></tr></thead>
        <tbody>
          {shops.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.description}</td>
              <td>{s.location}</td>
              <td><button onClick={() => handleDelete(s.id)} className="btn-danger">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
