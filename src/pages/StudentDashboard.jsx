import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ProgressBar from '../components/ProgressBar';
import { getCurrentUser, getProjectsByStudent, getTasksByAssignee } from '../utils/storage';
import '../styles/StudentDashboard.css';

const StudentDashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({
    totalProjects: 0,
    completedTasks: 0,
    pendingTasks: 0,
    totalTasks: 0,
  });

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);

    if (user) {
      const assignedProjects = getProjectsByStudent(user.id);
      setProjects(assignedProjects);

      const myTasks = getTasksByAssignee(user.id);
      const completedCount = myTasks.filter(t => t.status === 'completed').length;
      const pendingCount = myTasks.filter(t => t.status === 'pending').length;

      setStats({
        totalProjects: assignedProjects.length,
        completedTasks: completedCount,
        pendingTasks: pendingCount,
        totalTasks: myTasks.length,
      });
    }
  }, []);

  const getProjectProgress = (projectId) => {
    const projectTasks = getTasksByAssignee(currentUser?.id || 0).filter(
      t => t.projectId === projectId
    );
    if (projectTasks.length === 0) return 0;
    const completed = projectTasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / projectTasks.length) * 100);
  };

  return (
    <div className="student-layout">
      <Sidebar userRole="student" />
      <div className="student-content">
        <div className="student-header">
          <h1>👋 Welcome, {currentUser?.name}!</h1>
          <p>Your project dashboard</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>Total Projects</h3>
              <p className="stat-value">{stats.totalProjects}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Completed Tasks</h3>
              <p className="stat-value">{stats.completedTasks}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>Pending Tasks</h3>
              <p className="stat-value">{stats.pendingTasks}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <h3>Total Tasks</h3>
              <p className="stat-value">{stats.totalTasks}</p>
            </div>
          </div>
        </div>

        <div className="projects-section">
          <h2>📚 Your Assigned Projects</h2>

          {projects.length > 0 ? (
            <div className="projects-grid">
              {projects.map(project => (
                <div key={project.id} className="project-card">
                  <div className="project-card-header">
                    <h3>{project.name}</h3>
                    <span className="project-status">{project.status}</span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-meta">
                    <div className="meta-item">
                      <span>📅</span>
                      <span>{new Date(project.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="meta-item">
                      <span>👥</span>
                      <span>{project.studentCount} members</span>
                    </div>
                  </div>

                  <ProgressBar
                    percentage={getProjectProgress(project.id)}
                  />

                  <p className="progress-text">
                    {getProjectProgress(project.id)}% Complete
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No projects assigned yet 📭</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
