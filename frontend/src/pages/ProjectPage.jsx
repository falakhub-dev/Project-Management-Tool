import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProject } from '../api/projects';
import { fetchTasksByProject, createTask, moveTask } from '../api/tasks';
import { addComment, fetchComments } from '../api/comments';
import { fetchProjectMetrics } from '../api/reports';
import dayjs from 'dayjs';

const STATUSES = ['backlog', 'todo', 'in_progress', 'review', 'done'];

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'todo', startDate: '', dueDate: '' });
  const [commentsMap, setCommentsMap] = useState({}); // taskId -> comments[]

  const load = async () => {
    const [{ data: p }, { data: ts }, { data: m }] = await Promise.all([
      fetchProject(id),
      fetchTasksByProject(id),
      fetchProjectMetrics(id)
    ]);
    setProject(p);
    setTasks(ts);
    setMetrics(m);
  };

  useEffect(() => { load(); }, [id]);

  const onCreateTask = async (e) => {
    e.preventDefault();
    const payload = {
      ...newTask,
      project: id,
      startDate: newTask.startDate ? newTask.startDate : null,
      dueDate: newTask.dueDate ? newTask.dueDate : null
    };
    await createTask(payload);
    setNewTask({ title: '', description: '', status: 'todo', startDate: '', dueDate: '' });
    await load();
  };

  const onDropTask = async (taskId, status) => {
    await moveTask(taskId, status);
    await load();
  };

  const loadComments = async (taskId) => {
    const { data } = await fetchComments(taskId);
    setCommentsMap(prev => ({ ...prev, [taskId]: data }));
  };

  const onAddComment = async (taskId, body) => {
    await addComment(taskId, body);
    await loadComments(taskId);
  };

  return (
    <div>
      <h2>{project?.name}</h2>
      <p>{project?.description}</p>

      {/* Analytics */}
      <section style={{ margin: '16px 0', padding: 12, border: '1px solid #eee' }}>
        <h3>Analytics</h3>
        <p><b>Progress:</b> {metrics?.progress}%</p>
        <p><b>Total tasks:</b> {metrics?.total}</p>
        <p><b>By status:</b> {metrics && Object.entries(metrics.byStatus).map(([k, v]) => `${k}: ${v}`).join(', ')}</p>
        <p><b>Avg estimate:</b> {metrics?.avgEstimate} hours</p>
      </section>

      {/* Create Task */}
      <section style={{ margin: '16px 0', padding: 12, border: '1px solid #eee' }}>
        <h3>Create task</h3>
        <form onSubmit={onCreateTask}>
          <input placeholder="Title" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} />
          <input placeholder="Description" value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} />
          <select value={newTask.status} onChange={e => setNewTask({ ...newTask, status: e.target.value })}>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input type="date" value={newTask.startDate} onChange={e => setNewTask({ ...newTask, startDate: e.target.value })} />
          <input type="date" value={newTask.dueDate} onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })} />
          <button type="submit">Add</button>
        </form>
      </section>

      {/* Kanban Board */}
      <section style={{ display: 'grid', gridTemplateColumns: `repeat(${STATUSES.length}, 1fr)`, gap: 12 }}>
        {STATUSES.map(status => (
          <div key={status} style={{ border: '1px solid #ddd', borderRadius: 6, padding: 8 }}>
            <h4 style={{ textTransform: 'capitalize' }}>{status.replace('_', ' ')}</h4>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => onDropTask(e.dataTransfer.getData('taskId'), status)}
              style={{ minHeight: 120, padding: 6, background: '#fafafa' }}
            >
              {tasks.filter(t => t.status === status).map(t => (
                <div
                  key={t._id}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('taskId', t._id)}
                  style={{ background: 'white', border: '1px solid #ccc', borderRadius: 4, padding: 8, marginBottom: 8 }}
                >
                  <b>{t.title}</b>
                  <p style={{ fontSize: 12 }}>{t.description}</p>
                  <p style={{ fontSize: 12 }}>
                    {t.startDate && `Start: ${dayjs(t.startDate).format('YYYY-MM-DD')}`} {t.dueDate && ` Due: ${dayjs(t.dueDate).format('YYYY-MM-DD')}`}
                  </p>
                  <button onClick={() => loadComments(t._id)}>Load comments</button>
                  <div>
                    {(commentsMap[t._id] || []).map(c => (
                      <p key={c._id} style={{ fontSize: 12 }}>
                        <b>{c.author.name}:</b> {c.body}
                      </p>
                    ))}
                    <CommentInput onSubmit={(body) => onAddComment(t._id, body)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Gantt Chart */}
      <section style={{ marginTop: 24 }}>
        <h3>Gantt chart</h3>
        <Gantt tasks={tasks} />
      </section>
    </div>
  );
}

function CommentInput({ onSubmit }) {
  const [text, setText] = useState('');
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Add comment..." />
      <button onClick={() => { if (text.trim()) { onSubmit(text); setText(''); } }}>Send</button>
    </div>
  );
}

function Gantt({ tasks }) {
  // Simple horizontal bars for tasks based on date range
  const minDate = dayjs.min(tasks.map(t => dayjs(t.startDate || t.createdAt)));
  const maxDate = dayjs.max(tasks.map(t => dayjs(t.dueDate || t.createdAt)));
  const totalDays = Math.max(1, maxDate.diff(minDate, 'day'));

  return (
    <div style={{ border: '1px solid #ddd', padding: 12 }}>
      {tasks.filter(t => t.startDate && t.dueDate).map(t => {
        const start = dayjs(t.startDate);
        const end = dayjs(t.dueDate);
        const offset = start.diff(minDate, 'day');
        const length = Math.max(1, end.diff(start, 'day'));
        return (
          <div key={t._id} style={{ marginBottom: 8 }}>
            <span style={{ display: 'inline-block', width: 120 }}>{t.title}</span>
            <div style={{ display: 'inline-block', width: '70%', position: 'relative', height: 16, background: '#f5f5f5' }}>
              <div style={{
                position: 'absolute',
                left: `${(offset / totalDays) * 100}%`,
                width: `${(length / totalDays) * 100}%`,
                height: 16,
                background: '#4caf50'
              }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
