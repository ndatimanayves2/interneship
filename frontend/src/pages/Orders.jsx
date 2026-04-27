import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders/getAllOrders');
      setOrders(data);
    } catch { setError('Failed to load orders'); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleDelete = async (id) => {
    await api.delete(`/orders/deleteOrder/${id}`);
    fetchOrders();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Orders</h2>
        <div>
          <button onClick={() => navigate('/dashboard')} className="btn-secondary">Products</button>
          <button onClick={() => navigate('/shops')} className="btn-secondary">Shops</button>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr><th>ID</th><th>Product</th><th>Qty</th><th>Total</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id?.slice(0, 8)}...</td>
              <td>{o.productId?.slice(0, 8)}...</td>
              <td>{o.quantity}</td>
              <td>${o.totalPrice}</td>
              <td>{o.status}</td>
              <td><button onClick={() => handleDelete(o.id)} className="btn-danger">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
