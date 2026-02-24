import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getProjects, getMilestones, createMilestone, updateMilestone } from '../utils/storage';
import '../styles/MilestoneManagement.css';

const MilestoneManagement = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [milestones, setMilestones] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
    targetProgress: 50,
  });

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  useEffect(() => {
    if (selectedProjectId) {
      const projectMilestones = getMilestones().filter(m => m.projectId === selectedProjectId);
      setMilestones(projectMilestones);
    }
  }, [selectedProjectId]);

  const handleCreateMilestone = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !selectedProjectId) {
      alert('Please fill in all required fields');
      return;
    }

    const newMilestone = createMilestone({
      projectId: selectedProjectId,
      title: formData.title,
      description: formData.description,
      deadline: formData.deadline,
      targetProgress: parseInt(formData.targetProgress),
      status: 'pending',
    });

    setMilestones([...milestones, newMilestone]);
    setFormData({
      title: '',
      description: '',
      deadline: '',
      targetProgress: 50,
    });
    setShowForm(false);
  };

  const handleMarkComplete = (milestoneId) => {
    updateMilestone(milestoneId, { status: 'completed' });
    setMilestones(milestones.map(m =>
      m.id === milestoneId ? { ...m, status: 'completed' } : m
    ));
  };

  const getStatusBadgeClass = (status) => {
    return `milestone-status-${status}`;
  };

  return (
    <div className="admin-layout">
      <Sidebar userRole="admin" />
      <div className="admin-content">
        <div className="admin-header">
          <h1>🎯 Milestone Management</h1>
          <p>Track and manage project milestones</p>
        </div>

        <div className="milestone-container">
          <div className="project-selector">
            <label htmlFor="project-select">Select Project:</label>
            <select
              id="project-select"
              value={selectedProjectId || ''}
              onChange={(e) => setSelectedProjectId(parseInt(e.target.value))}
              className="form-select"
            >
              <option value="">-- Choose a project --</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          {selectedProjectId && (
            <div className="milestone-section">
              <div className="section-header">
                <h2>Milestones</h2>
                <button
                  className="add-milestone-btn"
                  onClick={() => setShowForm(!showForm)}
                >
                  {showForm ? '✕ Cancel' : '➕ Add Milestone'}
                </button>
              </div>

              {showForm && (
                <form onSubmit={handleCreateMilestone} className="milestone-form">
                  <div className="form-group">
                    <label>Milestone Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter milestone title"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe the milestone"
                      rows="3"
                      className="form-input form-textarea"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Deadline</label>
                      <input
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>Target Progress (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={formData.targetProgress}
                        onChange={(e) => setFormData({ ...formData, targetProgress: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <button type="submit" className="submit-btn">
                    ✅ Create Milestone
                  </button>
                </form>
              )}

              <div className="milestones-list">
                {milestones.length > 0 ? (
                  milestones.map(milestone => (
                    <div key={milestone.id} className="milestone-card">
                      <div className="milestone-header">
                        <h3>{milestone.title}</h3>
                        <span className={`milestone-badge ${getStatusBadgeClass(milestone.status)}`}>
                          {milestone.status.toUpperCase()}
                        </span>
                      </div>

                      <p className="milestone-description">{milestone.description}</p>

                      <div className="milestone-details">
                        <div className="detail-item">
                          <span className="label">📅 Deadline:</span>
                          <span className="value">
                            {new Date(milestone.deadline).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="detail-item">
                          <span className="label">🎯 Target Progress:</span>
                          <span className="value">{milestone.targetProgress}%</span>
                        </div>
                      </div>

                      {milestone.status === 'pending' && (
                        <button
                          className="complete-btn"
                          onClick={() => handleMarkComplete(milestone.id)}
                        >
                          ✅ Mark Complete
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <p>No milestones yet. Create your first milestone! 🎯</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {!selectedProjectId && (
            <div className="empty-state">
              <p>Select a project to manage its milestones 📋</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MilestoneManagement;
