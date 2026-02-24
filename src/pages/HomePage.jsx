import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <nav className="home-navbar">
        <h1 className="home-logo">🚀 TeamSync</h1>
        <button onClick={() => navigate('/login')} className="login-nav-btn">
          Login
        </button>
      </nav>

      <div className="hero-section">
        <h1 className="hero-title">Welcome to TeamSync</h1>
        <p className="hero-subtitle">
          Collaborate, Track Progress, and Manage Group Projects Effortlessly
        </p>

        <div className="features-section">
          <div className="feature-card">
            <span className="feature-icon">👥</span>
            <h3>Team Management</h3>
            <p>Organize students into groups and manage collaboration</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">✅</span>
            <h3>Task Tracking</h3>
            <p>Assign tasks and monitor progress in real-time</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎯</span>
            <h3>Milestones</h3>
            <p>Set deadlines and track project milestones</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📊</span>
            <h3>Analytics</h3>
            <p>Get detailed insights into project progress</p>
          </div>
        </div>

        <button onClick={() => navigate('/login')} className="hero-cta">
          Get Started 🚀
        </button>
      </div>

      <div className="info-section">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Login to Your Account</h3>
            <p>Teachers and students log in with their credentials</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Manage Projects</h3>
            <p>Teachers create projects and assign students to groups</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Assign Tasks</h3>
            <p>Create tasks, milestones, and deadlines for projects</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Track Progress</h3>
            <p>Monitor task completion and project progress in real-time</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
