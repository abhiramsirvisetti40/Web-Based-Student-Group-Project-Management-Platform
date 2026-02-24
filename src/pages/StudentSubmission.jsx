import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getCurrentUser, submitProject, getSubmissions, getProjectsByStudent } from '../utils/storage';
import '../styles/StudentSubmission.css';

const StudentSubmission = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [formData, setFormData] = useState({
    fileName: 'project-submission.zip',
    notes: '',
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);

    if (user) {
      const assignedProjects = getProjectsByStudent(user.id);
      setProjects(assignedProjects);

      const mySubmissions = getSubmissions().filter(s => s.studentId === user.id);
      setSubmissions(mySubmissions);
    }
  }, []);

  const handleSubmitProject = (e) => {
    e.preventDefault();

    if (!selectedProjectId) {
      alert('Please select a project');
      return;
    }

    if (!currentUser) return;

    const newSubmission = submitProject({
      projectId: selectedProjectId,
      studentId: currentUser.id,
      fileName: formData.fileName,
      notes: formData.notes,
    });

    setSubmissions([...submissions, newSubmission]);
    setFormData({
      fileName: 'project-submission.zip',
      notes: '',
    });
    setSelectedProjectId(null);
    setShowForm(false);
    alert('Project submitted successfully! ✅');
  };

  return (
    <div className="student-layout">
      <Sidebar userRole="student" />
      <div className="student-content">
        <div className="student-header">
          <h1>📤 Submit Your Project</h1>
          <p>Upload and track your project submissions</p>
        </div>

        <div className="submission-container">
          {/* Submission Form */}
          <div className="submission-form-section">
            <div className="section-header">
              <h2>New Submission</h2>
              <button
                className="toggle-form-btn"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? '✕ Cancel' : '➕ Submit Project'}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleSubmitProject} className="submission-form">
                <div className="form-group">
                  <label>Select Project *</label>
                  <select
                    value={selectedProjectId || ''}
                    onChange={(e) => setSelectedProjectId(parseInt(e.target.value))}
                    className="form-input"
                  >
                    <option value="">-- Choose a project --</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>File Name</label>
                  <input
                    type="text"
                    value={formData.fileName}
                    onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
                    placeholder="e.g., project-submission.zip"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Notes / Comments</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Add any notes or comments about your submission"
                    rows="4"
                    className="form-input form-textarea"
                  />
                </div>

                <button type="submit" className="submit-btn">
                  📤 Submit Project
                </button>
              </form>
            )}
          </div>

          {/* Submission History */}
          <div className="submission-history-section">
            <h2>📋 Submission History</h2>

            {submissions.length > 0 ? (
              <div className="submissions-list">
                {submissions.map(submission => (
                  <div key={submission.id} className="submission-item">
                    <div className="submission-item-header">
                      <div className="submission-title">
                        <h3>Project Submission</h3>
                        <span className={`status-badge status-${submission.status}`}>
                          {submission.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="submission-date">
                        📅 {new Date(submission.submittedAt).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="submission-item-details">
                      <div className="detail-row">
                        <span className="detail-label">File:</span>
                        <span className="detail-value">{submission.fileName}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Notes:</span>
                        <span className="detail-value">
                          {submission.notes || 'No notes provided'}
                        </span>
                      </div>

                      {submission.status === 'reviewed' && (
                        <>
                          <div className="detail-row review-row">
                            <span className="detail-label">Grade:</span>
                            <span className="grade-value">{submission.grade}</span>
                          </div>
                          <div className="detail-row review-row">
                            <span className="detail-label">Feedback:</span>
                            <span className="detail-value">
                              {submission.remarks || 'No feedback provided'}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No submissions yet 📭</p>
                <p className="empty-hint">Submit your first project to get started!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentSubmission;
