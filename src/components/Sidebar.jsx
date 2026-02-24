import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = ({ userRole }) => {
  const [isOpen, setIsOpen] = useState(true);

  const adminLinks = [
    { path: '/admin/dashboard', label: '📊 Dashboard', icon: '📊' },
    { path: '/admin/create-project', label: '➕ Create Project', icon: '➕' },
    { path: '/admin/tasks', label: '✅ Tasks', icon: '✅' },
    { path: '/admin/milestones', label: '🎯 Milestones', icon: '🎯' },
    { path: '/admin/submissions', label: '📝 Submissions', icon: '📝' },
  ];

  const studentLinks = [
    { path: '/student/dashboard', label: '📊 Dashboard', icon: '📊' },
    { path: '/student/tasks', label: '✅ Tasks', icon: '✅' },
    { path: '/student/submit', label: '📤 Submit', icon: '📤' },
  ];

  const links = userRole === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <button className="toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '←' : '→'}
      </button>
      <nav className="sidebar-nav">
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className="sidebar-link"
            title={link.label}
          >
            <span className="sidebar-icon">{link.icon}</span>
            {isOpen && <span className="sidebar-label">{link.label}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
