import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import ProgressBar from '../components/ProgressBar';
import { getProjects, getTasksByProject, getDashboardAnalytics } from '../utils/storage';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const allProjects = getProjects();
    setProjects(allProjects);
    setAnalytics(getDashboardAnalytics());
  }, []);

  const getProjectProgress = (projectId) => {
    const tasks = getTasksByProject(projectId);
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.status === 'completed').length;
    return (completed / tasks.length) * 100;
  };

  return (
    <div className="admin-layout">
      <Sidebar userRole="admin" />
      <div className="admin-content">
        <div className="admin-header">
          <h1>📊 Admin Dashboard</h1>
          <p>Manage your group projects and track student progress</p>
        </div>

        {analytics && (
          <div className="analytics-cards">
            <DashboardCard
              icon="📁"
              title="Total Projects"
              value={analytics.totalProjects}
              color="blue"
            />
            <DashboardCard
              icon="✅"
              title="Completed Tasks"
              value={analytics.completedTasks}
              color="green"
            />
            <DashboardCard
              icon="⏳"
              title="Pending Tasks"
              value={analytics.pendingTasks}
              color="orange"
            />
            <DashboardCard
              icon="📋"
              title="Total Tasks"
              value={analytics.totalTasks}
              color="purple"
            />
          </div>
        )}

        <div className="projects-section">
          <h2>Active Projects</h2>
          {projects.length > 0 ? (
            <div className="projects-grid">
              {projects.map(project => (
                <div key={project.id} className="project-item">
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-meta">
                    <span>👥 {project.studentCount || 0} students</span>
                    <span>📅 {new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                  <ProgressBar
                    progress={getProjectProgress(project.id)}
                    label="Project Progress"
                  />
                  <div className="project-status">
                    <span className={`status-badge status-${project.status}`}>
                      {project.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No projects yet. Create your first project to get started! 🚀</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
