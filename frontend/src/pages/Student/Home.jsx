import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function StudentHome() {
    const [courses, setCourses] = useState([]);
    const [majors, setMajors] = useState([]);
    const [selectedMajor, setSelectedMajor] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        // Fetch majors
        api.get('/public/majors').then(res => setMajors(res.data));
        // Fetch courses
        fetchCourses();
    }, []);

    const fetchCourses = () => {
        let query = '/public/courses?';
        if (selectedMajor) query += `major_id=${selectedMajor}&`;
        if (search) query += `search=${search}`;
        api.get(query).then(res => setCourses(res.data));
    };

    useEffect(() => {
        fetchCourses();
    }, [selectedMajor, search]);

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Available Courses</h1>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <input
                    type="text"
                    placeholder="Search courses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: '0.5rem', width: '300px' }}
                />
                <select
                    value={selectedMajor}
                    onChange={(e) => setSelectedMajor(e.target.value)}
                    style={{ padding: '0.5rem' }}
                >
                    <option value="">All Majors</option>
                    {majors.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {courses.map(course => (
                    <div key={course.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
                        <h3>{course.title}</h3>
                        <p>{course.description}</p>
                        <p><small>{course.type} | {course.professor?.name}</small></p>
                        {course.file_path && (
                            <a href={`http://localhost:8000/storage/${course.file_path}`} target="_blank" rel="noreferrer">Download</a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
