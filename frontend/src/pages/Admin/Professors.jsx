import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function AdminProfessors() {
    const [professors, setProfessors] = useState([]);
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProfessors();
    }, []);

    const fetchProfessors = () => {
        api.get('/admin/professors').then(res => setProfessors(res.data));
    };

    const handleDelete = async (id) => {
        if (confirm('Are you sure?')) {
            await api.delete(`/admin/professors/${id}`);
            fetchProfessors();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/professors', { ...form, role: 'professor' });
            setForm({ name: '', email: '', password: '' });
            fetchProfessors();
        } catch (err) {
            setError('Failed to create professor.');
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <Link to="/admin">Back to Dashboard</Link>
            <h1>Manage Professors</h1>

            <div style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ccc' }}>
                <h3>Add Professor</h3>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <input
                        placeholder="Name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        required
                        style={{ padding: '0.5rem' }}
                    />
                    <input
                        placeholder="Email"
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        required
                        style={{ padding: '0.5rem' }}
                    />
                    <input
                        placeholder="Password"
                        type="password"
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        required
                        style={{ padding: '0.5rem' }}
                    />
                    <button type="submit" style={{ padding: '0.5rem' }}>Add</button>
                </form>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>
                        <th style={{ padding: '0.5rem' }}>Name</th>
                        <th style={{ padding: '0.5rem' }}>Email</th>
                        <th style={{ padding: '0.5rem' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {professors.map(prof => (
                        <tr key={prof.id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '0.5rem' }}>{prof.name}</td>
                            <td style={{ padding: '0.5rem' }}>{prof.email}</td>
                            <td style={{ padding: '0.5rem' }}>
                                <button onClick={() => handleDelete(prof.id)} style={{ color: 'red' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
