import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function ProfessorCourses() {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = () => {
        api.get('/professor/courses').then(res => setCourses(res.data));
    };

    const handleDelete = async (id) => {
        if (confirm('Are you sure?')) {
            await api.delete(`/professor/courses/${id}`);
            fetchCourses();
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <Link to="/professor">Back to Dashboard</Link>
            <h1>My Courses</h1>
            <Link to="/professor/upload" style={{ display: 'inline-block', marginBottom: '1rem', padding: '0.5rem', background: '#eee', textDecoration: 'none' }}>+ Upload New Course</Link>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {courses.map(course => (
                    <div key={course.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
                        <h3>{course.title}</h3>
                        <p>{course.description}</p>
                        <p><small>{course.range?.name} - {course.module?.name}</small></p>
                        <button onClick={() => handleDelete(course.id)} style={{ color: 'red' }}>Delete</button>
                    </div>
                ))}
                {courses.length === 0 && <p>No courses uploaded yet.</p>}
            </div>
        </div>
    );
}
