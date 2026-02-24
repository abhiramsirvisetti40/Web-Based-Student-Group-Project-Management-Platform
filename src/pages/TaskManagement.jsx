import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/TaskCard';
import { getProjects, getTasks, createTask, updateTask, getUsers } from '../utils/storage';
import '../styles/TaskManagement.css';

const TaskManagement = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedTo: '',
    deadline: '',
    priority: 'medium',
  });

  useEffect(() => {
    setProjects(getProjects());
    setStudents(getUsers().filter(u => u.role === 'student'));
  }, []);

  useEffect(() => {
    if (selectedProjectId) {
      const projectTasks = getTasks().filter(t => t.projectId === selectedProjectId);
      setTasks(projectTasks);
    }
  }, [selectedProjectId]);

  const handleCreateTask = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !selectedProjectId) {
      alert('Please fill in all required fields');
      return;
    }

    const assignedStudent = students.find(s => s.id === parseInt(formData.assignedTo));

    const newTask = createTask({
      projectId: selectedProjectId,
      title: formData.title,
      description: formData.description,
      assignedTo: parseInt(formData.assignedTo),
      assignedToName: assignedStudent ? assignedStudent.name : 'Unassigned',
      deadline: formData.deadline,
      priority: formData.priority,
    });

    setTasks([...tasks, newTask]);
    setFormData({
      title: '',
      description: '',
      assignedTo: '',
      deadline: '',
      priority: 'medium',
    });
    setShowForm(false);
  };

  const handleStatusChange = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const updatedTasks = getTasks().filter(t => t.id !== taskId);
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      setTasks(tasks.filter(t => t.id !== taskId));
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar userRole="admin" />
      <div className="admin-content">
        <div className="admin-header">
          <h1>✅ Task Management</h1>
          <p>Create and manage project tasks</p>
        </div>

        <div className="task-management-container">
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
            <div className="task-section">
              <div className="section-header">
                <h2>Tasks for Selected Project</h2>
                <button
                  className="add-task-btn"
                  onClick={() => setShowForm(!showForm)}
                >
                  {showForm ? '✕ Cancel' : '➕ Add Task'}
                </button>
              </div>

              {showForm && (
                <form onSubmit={handleCreateTask} className="task-form">
                  <div className="form-group">
                    <label>Task Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter task title"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Task description"
                      rows="3"
                      className="form-input form-textarea"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Assign To</label>
                      <select
                        value={formData.assignedTo}
                        onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                        className="form-input"
                      >
                        <option value="">-- Select student --</option>
                        {students.map(student => (
                          <option key={student.id} value={student.id}>
                            {student.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Priority</label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                        className="form-input"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Deadline</label>
                      <input
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <button type="submit" className="submit-btn">
                    ✅ Create Task
                  </button>
                </form>
              )}

              <div className="tasks-list">
                {tasks.length > 0 ? (
                  tasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={handleStatusChange}
                      onDelete={handleDeleteTask}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    <p>No tasks yet. Create your first task! ✅</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {!selectedProjectId && (
            <div className="empty-state">
              <p>Select a project to view and manage its tasks 📋</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskManagement;
