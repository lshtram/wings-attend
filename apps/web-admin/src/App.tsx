import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { supabase } from './lib/supabase';
import { useAuth } from './contexts/AuthContext';

function Sidebar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-small"><i className="fa-solid fa-graduation-cap"></i></div>
        <span className="brand-name">Wings Admin</span>
      </div>

      <nav className="side-nav">
        <Link to="/" className={`nav-item ${isActive('/')}`}>
          <i className="fa-solid fa-chart-line"></i> Dashboard
        </Link>
        <Link to="/courses" className={`nav-item ${isActive('/courses')}`}>
          <i className="fa-solid fa-book-open"></i> Courses & Scheduling
        </Link>
        <Link to="/users" className={`nav-item ${isActive('/users')}`}>
          <i className="fa-solid fa-users-gear"></i> User Management
        </Link>
        <Link to="/reports" className={`nav-item ${isActive('/reports')}`}>
          <i className="fa-solid fa-file-invoice"></i> Reports & Timesheets
        </Link>
        <Link to="/settings" className={`nav-item ${isActive('/settings')}`}>
          <i className="fa-solid fa-gear"></i> Settings
        </Link>
      </nav>

      <div className="sidebar-footer">
        <div className="admin-profile">
          <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" />
          <div>
            <strong>David Admin</strong>
            <span>System Owner</span>
          </div>
        </div>
        <button className="btn-icon" title="Logout"><i className="fa-solid fa-arrow-right-from-bracket"></i></button>
      </div>
    </aside>
  );
}

function AdminLayout({ children, title }: { children: React.ReactNode, title: string }) {
  return (
    <div id="main-app">
      <Sidebar />
      <main className="main-content">
        <header className="top-header">
          <h2 id="page-title">{title}</h2>
          <div className="header-actions">
            <div className="search-bar">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input type="text" placeholder="Search students, teachers, courses..." />
            </div>
            <button className="btn-primary" style={{ width: 'auto' }}>
              <i className="fa-solid fa-bullhorn"></i> Global Broadcast
            </button>
            <button className="btn-icon"><i className="fa-regular fa-bell"></i></button>
          </div>
        </header>

        <div className="content-scroll">
          {children}
        </div>
      </main>
    </div>
  );
}

const DashboardContent = () => {
  return (
    <div className="view-content active">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="icon-wrap bg-blue"><i className="fa-solid fa-users"></i></div>
          <div className="metric-info">
            <h3>Total Students</h3>
            <strong>1,248</strong>
          </div>
        </div>
        <div className="metric-card">
          <div className="icon-wrap bg-teal"><i className="fa-solid fa-chalkboard-user"></i></div>
          <div className="metric-info">
            <h3>Active Teachers</h3>
            <strong>42</strong>
          </div>
        </div>
        <div className="metric-card">
          <div className="icon-wrap bg-orange"><i className="fa-solid fa-book"></i></div>
          <div className="metric-info">
            <h3>Active Courses</h3>
            <strong>86</strong>
          </div>
        </div>
        <div className="metric-card">
          <div className="icon-wrap bg-green"><i className="fa-solid fa-check-double"></i></div>
          <div className="metric-info">
            <h3>Attendance Rate</h3>
            <strong>94.2%</strong>
          </div>
        </div>
      </div>

      <div className="dashboard-panels">
        <div className="panel">
          <div className="panel-header">
            <h3>Today's Classes</h3>
            <a href="#">View All</a>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Teacher</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>English Literature</td>
                <td>Sarah Jenkins</td>
                <td>09:00 AM</td>
                <td><span className="badge badge-green">Completed</span></td>
              </tr>
              <tr>
                <td>History: WW II</td>
                <td>Sarah Jenkins</td>
                <td>11:00 AM</td>
                <td><span className="badge badge-blue">In Progress</span></td>
              </tr>
              <tr>
                <td>Advanced Algebra II</td>
                <td>Mark Johnson</td>
                <td>14:00 PM</td>
                <td><span className="badge badge-gray">Upcoming</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Recent System Activity</h3>
          </div>
          <ul className="activity-list">
            <li>
              <div className="activity-icon bg-gray"><i className="fa-solid fa-file-export"></i></div>
              <div className="activity-text">
                <strong>Timesheet Exported</strong>
                <span>Exported 'Oct 2023' report to Google Sheets.</span>
              </div>
              <span className="time">10m ago</span>
            </li>
            <li>
              <div className="activity-icon bg-gray"><i className="fa-solid fa-bullhorn"></i></div>
              <div className="activity-text">
                <strong>Broadcast Sent</strong>
                <span>"Campus closed tomorrow" to ALL STUDENTS.</span>
              </div>
              <span className="time">1h ago</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => <AdminLayout title="Dashboard Overview"><DashboardContent /></AdminLayout>;
const Courses = () => <AdminLayout title="Courses & Scheduling"><div className="view-content active"><h1>Courses Content Coming Soon</h1></div></AdminLayout>;
const UsersPage = () => <AdminLayout title="User Management"><div className="view-content active"><h1>Users Content Coming Soon</h1></div></AdminLayout>;
const Reports = () => <AdminLayout title="Reports & Timesheets"><div className="view-content active"><h1>Reports Content Coming Soon</h1></div></AdminLayout>;
const Settings = () => <AdminLayout title="Settings"><div className="view-content active"><h1>Settings Content Coming Soon</h1></div></AdminLayout>;

function Login() {
  const [email, setEmail] = useState('test-admin@wings.edu');
  const [password, setPassword] = useState('test-password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
  };

  return (
    <div id="view-login" className="screen active">
      <div className="login-wrapper">
        <div className="logo"><i className="fa-solid fa-gears"></i></div>
        <h1>Wings Admin</h1>
        <h2>System Administration</h2>
        <form id="login-form" onSubmit={handleLogin}>
          {error && <div style={{ color: 'var(--danger-red)', marginBottom: '16px', fontSize: '14px', textAlign: 'center' }}>{error}</div>}
          <div className="input-group">
            <i className="fa-regular fa-envelope"></i>
            <input type="email" placeholder="Admin Email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="input-group" style={{ marginBottom: '24px' }}>
            <i className="fa-solid fa-lock"></i>
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'LOGGING IN...' : 'ACCESS CONTROL PANEL'}
          </button>
        </form>
      </div>
    </div>
  );
}

function MainAppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

function App() {
  const { session } = useAuth();
  
  return (
    <Router>
      {!session ? <Login /> : <MainAppRoutes />}
    </Router>
  );
}

export default App;
