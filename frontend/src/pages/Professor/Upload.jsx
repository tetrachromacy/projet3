import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link, useNavigate } from 'react-router-dom';

export default function ProfessorUpload() {
    const navigate = useNavigate();
    const [majors, setMajors] = useState([]);
    const [groups, setGroups] = useState([]);
    const [modules, setModules] = useState([]);

    const [form, setForm] = useState({
        title: '',
        description: '',
        type: 'cours',
        major_id: '',
        module_id: '',
        group_id: '',
        file: null
    });

    useEffect(() => {
        api.get('/public/majors').then(res => setMajors(res.data));
    }, []);

    useEffect(() => {
        if (form.major_id) {
            api.get(`/public/groups?major_id=${form.major_id}`).then(res => setGroups(res.data));
            api.get(`/public/modules?major_id=${form.major_id}`).then(res => setModules(res.data));
        }
    }, [form.major_id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(form).forEach(key => {
            data.append(key, form[key]);
        });

        try {
            await api.post('/professor/upload', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            navigate('/professor/courses');
        } catch (e) {
            alert('Upload failed');
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <Link to="/professor">Back to Dashboard</Link>
            <h1>Upload Course</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
                <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />

                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option value="cours">Cours</option>
                    <option value="td">TD</option>
                    <option value="tp">TP</option>
                </select>

                <select value={form.major_id} onChange={e => setForm({ ...form, major_id: e.target.value })} required>
                    <option value="">Select Major</option>
                    {majors.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>

                <select value={form.module_id} onChange={e => setForm({ ...form, module_id: e.target.value })} required disabled={!form.major_id}>
                    <option value="">Select Module</option>
                    {modules.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>

                <select value={form.group_id} onChange={e => setForm({ ...form, group_id: e.target.value })} required disabled={!form.major_id}>
                    <option value="">Select Group</option>
                    {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>

                <input type="file" onChange={e => setForm({ ...form, file: e.target.files[0] })} required />

                <button type="submit">Upload</button>
            </form>
        </div>
    );
}
