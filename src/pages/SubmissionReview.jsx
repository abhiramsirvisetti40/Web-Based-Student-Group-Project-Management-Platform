import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getProjects, getSubmissions, reviewSubmission, getUsers } from '../utils/storage';
import '../styles/SubmissionReview.css';

const SubmissionReview = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [reviewingId, setReviewingId] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    grade: '',
    remarks: '',
  });

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  useEffect(() => {
    if (selectedProjectId) {
      const projectSubmissions = getSubmissions().filter(s => s.projectId === selectedProjectId);
      setSubmissions(projectSubmissions);
    }
  }, [selectedProjectId]);

  const handleReviewSubmission = (submissionId) => {
    if (!reviewForm.grade.trim()) {
      alert('Please enter a grade');
      return;
    }

    reviewSubmission(submissionId, reviewForm.grade, reviewForm.remarks);
    setSubmissions(submissions.map(s =>
      s.id === submissionId
        ? {
          ...s,
          status: 'reviewed',
          grade: reviewForm.grade,
          remarks: reviewForm.remarks,
        }
        : s
    ));
    setReviewingId(null);
    setReviewForm({ grade: '', remarks: '' });
  };

  const getStudentName = (userId) => {
    const users = getUsers();
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Unknown Student';
  };

  return (
    <div className="admin-layout">
      <Sidebar userRole="admin" />
      <div className="admin-content">
        <div className="admin-header">
          <h1>📝 Review Submissions</h1>
          <p>Review and grade student project submissions</p>
        </div>

        <div className="submission-container">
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
            <div className="submissions-section">
              <h2>Project Submissions</h2>

              <div className="submissions-list">
                {submissions.length > 0 ? (
                  submissions.map(submission => (
                    <div key={submission.id} className="submission-card">
                      <div className="submission-header">
                        <div className="submission-info">
                          <h3>👤 {getStudentName(submission.studentId)}</h3>
                          <span className={`status-badge status-${submission.status}`}>
                            {submission.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="submission-date">
                          📅 {new Date(submission.submittedAt).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="submission-details">
                        <p><strong>Notes:</strong> {submission.notes || 'No notes provided'}</p>
                        <p><strong>File:</strong> {submission.fileName || 'project-submission.zip'}</p>
                      </div>

                      {submission.status === 'reviewed' && (
                        <div className="review-result">
                          <div className="review-item">
                            <span className="review-label">Grade:</span>
                            <span className="review-value">{submission.grade}</span>
                          </div>
                          <div className="review-item">
                            <span className="review-label">Remarks:</span>
                            <span className="review-value">{submission.remarks}</span>
                          </div>
                        </div>
                      )}

                      {submission.status === 'pending' && reviewingId !== submission.id && (
                        <button
                          className="review-btn"
                          onClick={() => setReviewingId(submission.id)}
                        >
                          ✏️ Review Submission
                        </button>
                      )}

                      {reviewingId === submission.id && (
                        <div className="review-form">
                          <div className="form-group">
                            <label>Grade (A, B, C, etc.)</label>
                            <input
                              type="text"
                              value={reviewForm.grade}
                              onChange={(e) => setReviewForm({ ...reviewForm, grade: e.target.value })}
                              placeholder="Enter grade"
                              className="form-input"
                            />
                          </div>

                          <div className="form-group">
                            <label>Remarks/Feedback</label>
                            <textarea
                              value={reviewForm.remarks}
                              onChange={(e) => setReviewForm({ ...reviewForm, remarks: e.target.value })}
                              placeholder="Provide feedback to the student"
                              rows="3"
                              className="form-input form-textarea"
                            />
                          </div>

                          <div className="form-buttons">
                            <button
                              className="submit-btn"
                              onClick={() => handleReviewSubmission(submission.id)}
                            >
                              ✅ Submit Review
                            </button>
                            <button
                              className="cancel-btn"
                              onClick={() => setReviewingId(null)}
                            >
                              ✕ Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <p>No submissions yet for this project 📋</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {!selectedProjectId && (
            <div className="empty-state">
              <p>Select a project to view and review submissions 📋</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubmissionReview;
