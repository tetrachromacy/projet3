import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminDashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Admin Dashboard</h1>
            <button onClick={handleLogout}>Logout</button>
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p>Manage content and users:</p>
                <Link to="/admin/professors" style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px', textDecoration: 'none', color: 'black' }}>Manage Professors</Link>
                <Link to="/admin/structure" style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px', textDecoration: 'none', color: 'black' }}>Manage Structure</Link>
            </div>
        </div>
    );
}
