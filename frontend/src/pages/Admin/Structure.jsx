import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function AdminStructure() {
    const [activeTab, setActiveTab] = useState('majors');
    const [majors, setMajors] = useState([]);
    const [groups, setGroups] = useState([]);
    const [modules, setModules] = useState([]);

    // Forms
    const [majorForm, setMajorForm] = useState({ name: '', description: '' });
    const [groupForm, setGroupForm] = useState({ name: '', major_id: '' });
    const [moduleForm, setModuleForm] = useState({ name: '', major_id: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const [m, g, mod] = await Promise.all([
            api.get('/admin/majors'),
            api.get('/admin/groups'),
            api.get('/admin/modules')
        ]);
        setMajors(m.data);
        setGroups(g.data);
        setModules(mod.data);
    };

    const handleDelete = async (type, id) => {
        if (confirm('Are you sure?')) {
            await api.delete(`/admin/${type}/${id}`);
            fetchData();
        }
    };

    const handleAddMajor = async (e) => {
        e.preventDefault();
        await api.post('/admin/majors', majorForm);
        setMajorForm({ name: '', description: '' });
        fetchData();
    };

    const handleAddGroup = async (e) => {
        e.preventDefault();
        await api.post('/admin/groups', groupForm);
        setGroupForm({ name: '', major_id: '' });
        fetchData();
    };

    const handleAddModule = async (e) => {
        e.preventDefault();
        await api.post('/admin/modules', moduleForm);
        setModuleForm({ name: '', major_id: '' });
        fetchData();
    };

    return (
        <div style={{ padding: '2rem' }}>
            <Link to="/admin">Back to Dashboard</Link>
            <h1>Manage Structure</h1>

            <div style={{ marginBottom: '1rem' }}>
                <button onClick={() => setActiveTab('majors')} disabled={activeTab === 'majors'}>Majors</button>
                <button onClick={() => setActiveTab('groups')} disabled={activeTab === 'groups'}>Groups</button>
                <button onClick={() => setActiveTab('modules')} disabled={activeTab === 'modules'}>Modules</button>
            </div>

            {activeTab === 'majors' && (
                <div>
                    <h3>Majors</h3>
                    <form onSubmit={handleAddMajor} style={{ marginBottom: '1rem' }}>
                        <input placeholder="Name" value={majorForm.name} onChange={e => setMajorForm({ ...majorForm, name: e.target.value })} required />
                        <input placeholder="Description" value={majorForm.description} onChange={e => setMajorForm({ ...majorForm, description: e.target.value })} />
                        <button type="submit">Add Major</button>
                    </form>
                    <ul>
                        {majors.map(m => (
                            <li key={m.id}>
                                {m.name} <button onClick={() => handleDelete('majors', m.id)} style={{ color: 'red' }}>X</button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {activeTab === 'groups' && (
                <div>
                    <h3>Groups</h3>
                    <form onSubmit={handleAddGroup} style={{ marginBottom: '1rem' }}>
                        <select value={groupForm.major_id} onChange={e => setGroupForm({ ...groupForm, major_id: e.target.value })} required>
                            <option value="">Select Major</option>
                            {majors.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                        <input placeholder="Group Name" value={groupForm.name} onChange={e => setGroupForm({ ...groupForm, name: e.target.value })} required />
                        <button type="submit">Add Group</button>
                    </form>
                    <ul>
                        {groups.map(g => (
                            <li key={g.id}>
                                {g.name} (Major: {g.major?.name}) <button onClick={() => handleDelete('groups', g.id)} style={{ color: 'red' }}>X</button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {activeTab === 'modules' && (
                <div>
                    <h3>Modules</h3>
                    <form onSubmit={handleAddModule} style={{ marginBottom: '1rem' }}>
                        <select value={moduleForm.major_id} onChange={e => setModuleForm({ ...moduleForm, major_id: e.target.value })} required>
                            <option value="">Select Major</option>
                            {majors.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                        <input placeholder="Module Name" value={moduleForm.name} onChange={e => setModuleForm({ ...moduleForm, name: e.target.value })} required />
                        <button type="submit">Add Module</button>
                    </form>
                    <ul>
                        {modules.map(m => (
                            <li key={m.id}>
                                {m.name} (Major: {m.major?.name}) <button onClick={() => handleDelete('modules', m.id)} style={{ color: 'red' }}>X</button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
