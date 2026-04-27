import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', location: '',
    phoneNumber: '', gender: '', age: '', date_of_birth: '', type: 'customer'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', { ...form, age: form.age ? Number(form.age) : undefined });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Registration failed');
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input placeholder="Name" value={form.name} onChange={set('name')} required />
          <input placeholder="Email" type="email" value={form.email} onChange={set('email')} required />
          <input placeholder="Password" type="password" value={form.password} onChange={set('password')} required />
          <input placeholder="Location" value={form.location} onChange={set('location')} required />
          <input placeholder="Phone Number" value={form.phoneNumber} onChange={set('phoneNumber')} />
          <select value={form.gender} onChange={set('gender')}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <input placeholder="Age" type="number" value={form.age} onChange={set('age')} />
          <input placeholder="Date of Birth (DD-MM-YYYY)" value={form.date_of_birth} onChange={set('date_of_birth')} />
          <select value={form.type} onChange={set('type')}>
            <option value="customer">Customer</option>
            <option value="Seller">Seller</option>
            <option value="deliver">Deliver</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit">Register</button>
        </form>
        <p>Already have an account? <Link to="/">Login</Link></p>
      </div>
    </div>
  );
}
