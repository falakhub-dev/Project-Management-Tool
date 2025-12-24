import { useEffect, useState } from 'react';
import { fetchProjects, createProject } from '../api/projects';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });

  const load = async () => {
    const { data } = await fetchProjects();
    setProjects(data);
  };

  useEffect(() => { load(); }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    await createProject(form);
    setForm({ name: '', description: '' });
    await load();
  };

  return (
    <div>
      <h2>Your projects</h2>
      <ul>
        {projects.map(p => (
          <li key={p._id}>
            <Link to={`/project/${p._id}`}>{p.name}</Link> — {p.status}
          </li>
        ))}
      </ul>

      <h3>Create project</h3>
      <form onSubmit={onCreate} style={{ maxWidth: 420 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
