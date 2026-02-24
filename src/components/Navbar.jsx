import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/storage';
import '../styles/Navbar.css';

const Navbar = () => {
  const currentUser = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🚀</span> TeamSync
        </Link>
      </div>
      <div className="navbar-right">
        {currentUser ? (
          <>
            <span className="user-info">
              <span className="user-role">{currentUser.role === 'admin' ? '👨‍🏫' : '👨‍🎓'}</span>
              {currentUser.name}
            </span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : null}
      </div>
    </nav>
  );
};

export default Navbar;
