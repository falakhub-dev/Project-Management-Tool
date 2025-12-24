import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div>
      <nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
        <Link to="/dashboard">Dashboard</Link>
        <span style={{ float: 'right' }}>
          {token ? <button onClick={logout}>Logout</button> : <Link to="/login">Login</Link>}
        </span>
      </nav>
      <div style={{ padding: 16 }}>
        <Outlet />
      </div>
    </div>
  );
}
