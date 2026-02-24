import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../utils/storage';
import '../styles/LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    const user = loginUser(email, password);
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } else {
      setError('Invalid email or password');
    }
  };

  const handleDemoLogin = (role) => {
    if (role === 'admin') {
      setEmail('admin@teamsync.com');
      setPassword('admin123');
    } else {
      setEmail('student1@teamsync.com');
      setPassword('student123');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <h1 className="login-title">🚀 TeamSync</h1>
            <p className="login-subtitle">Group Project Management Platform</p>
          </div>

          <div className="demo-credentials">
            <h3>Demo Credentials:</h3>
            <div className="demo-options">
              <div className="demo-option">
                <h4>👨‍🏫 Teacher Account</h4>
                <p>Email: admin@teamsync.com</p>
                <p>Password: admin123</p>
                <button className="demo-btn" onClick={() => handleDemoLogin('admin')}>
                  Auto-fill Admin
                </button>
              </div>
              <div className="demo-option">
                <h4>👨‍🎓 Student Account</h4>
                <p>Email: student1@teamsync.com</p>
                <p>Password: student123</p>
                <button className="demo-btn" onClick={() => handleDemoLogin('student')}>
                  Auto-fill Student
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            {error && <div className="error-message">{error}</div>}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="form-input"
              />
            </div>

            <button type="submit" className="login-button">
              Login
            </button>
          </form>

          <p className="login-footer">
            TeamSync © 2024 - Student Group Project Management
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
