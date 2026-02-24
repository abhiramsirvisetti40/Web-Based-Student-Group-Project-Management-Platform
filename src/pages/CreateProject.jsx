import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getProjects, createProject, getUsers, assignStudentToGroup } from '../utils/storage';
import '../styles/CreateProject.css';

const CreateProject = () => {
  const [projects, setProjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    dueDate: '',
  });

  useEffect(() => {
    setProjects(getProjects());
    setStudents(getUsers().filter(u => u.role === 'student'));
  }, []);

  const handleCreateProject = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Please enter project name');
      return;
    }

    const newProject = createProject({
      ...formData,
      studentCount: selectedStudents.length,
    });

    // Assign students to project
    selectedStudents.forEach(studentId => {
      assignStudentToGroup(newProject.id, studentId);
    });

    setProjects([...projects, newProject]);
    setFormData({
      name: '',
      description: '',
      dueDate: '',
    });
    setSelectedStudents([]);
    setSuccessMessage('✅ Project created successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
    setShowForm(false);
  };

  const handleStudentToggle = (studentId) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter(id => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar userRole="admin" />
      <div className="admin-content">
        <div className="admin-header">
          <h1>➕ Create Project</h1>
          <p>Create a new group project and assign students</p>
        </div>

        <div className="create-project-container">
          {successMessage && <div className="success-message">{successMessage}</div>}

          <button
            className="add-task-btn"
            onClick={() => setShowForm(!showForm)}
            style={{ marginBottom: '2rem' }}
          >
            {showForm ? '✕ Cancel' : '➕ New Project'}
          </button>

          {showForm && (
            <form onSubmit={handleCreateProject} className="create-project-form">
              <div className="form-group">
                <label>Project Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter project name"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the project"
                  rows="3"
                  className="form-input form-textarea"
                />
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Assign Students</label>
                <div className="students-grid">
                  {students.map(student => (
                    <label key={student.id} className="student-checkbox">
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => handleStudentToggle(student.id)}
                      />
                      <span>{student.name}</span>
                    </label>
                  ))}
                </div>
                <div className="selected-count">
                  {selectedStudents.length} student(s) selected
                </div>
              </div>

              <div className="form-buttons">
                <button type="submit" className="submit-btn">
                  ✅ Create Project
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="cancel-btn"
                >
                  ✕ Cancel
                </button>
              </div>
            </form>
          )}

          <div className="projects-section">
            <h2>All Projects</h2>
            {projects.length > 0 ? (
              <div className="projects-grid">
                {projects.map(project => (
                  <div key={project.id} className="project-item">
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-meta">
                      <span>👥 {project.studentCount} students</span>
                      <span>📅 {new Date(project.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="project-status">
                      <span className="status-badge status-active">
                        {project.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No projects created yet. Create your first project! 🚀</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;
