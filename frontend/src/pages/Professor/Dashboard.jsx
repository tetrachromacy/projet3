import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function ProfessorDashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Professor Dashboard</h1>
            <button onClick={handleLogout}>Logout</button>
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p>Upload and Manage your courses here.</p>
                <Link to="/professor/courses" style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px', textDecoration: 'none', color: 'black' }}>My Courses</Link>
                <Link to="/professor/upload" style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px', textDecoration: 'none', color: 'black' }}>Upload New Course</Link>
            </div>
        </div>
    );
}
