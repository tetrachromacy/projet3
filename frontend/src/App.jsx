import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/Admin/Dashboard';
import ProfessorDashboard from './pages/Professor/Dashboard';
import StudentHome from './pages/Student/Home';
import AdminProfessors from './pages/Admin/Professors';
import AdminStructure from './pages/Admin/Structure';
import ProfessorCourses from './pages/Professor/Courses';
import ProfessorUpload from './pages/Professor/Upload';
import { useAuth } from './contexts/AuthContext';
import './App.css';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;

  return children;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Student/Public Route */}
      <Route path="/" element={<StudentHome />} />

      {/* Admin Route */}
      <Route path="/admin/*" element={
        <ProtectedRoute role="admin">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/professors" element={<AdminProfessors />} />
            <Route path="/structure" element={<AdminStructure />} />
          </Routes>
        </ProtectedRoute>
      } />

      {/* Professor Route */}
      <Route path="/professor/*" element={
        <ProtectedRoute role="professor">
          <Routes>
            <Route path="/" element={<ProfessorDashboard />} />
            <Route path="/courses" element={<ProfessorCourses />} />
            <Route path="/upload" element={<ProfessorUpload />} />
          </Routes>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;
