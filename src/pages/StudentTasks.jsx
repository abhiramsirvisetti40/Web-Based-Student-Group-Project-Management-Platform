import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/TaskCard';
import { getCurrentUser, getTasksByAssignee, updateTask } from '../utils/storage';
import '../styles/StudentTasks.css';

const StudentTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const user = getCurrentUser();

    if (user) {
      const myTasks = getTasksByAssignee(user.id);
      setTasks(myTasks);
      setFilteredTasks(myTasks);
    }
  }, []);

  useEffect(() => {
    if (filterStatus === 'all') {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter(t => t.status === filterStatus));
    }
  }, [filterStatus, tasks]);

  const handleStatusChange = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const getTaskStats = () => {
    return {
      all: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      in_progress: tasks.filter(t => t.status === 'in_progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
    };
  };

  const stats = getTaskStats();

  return (
    <div className="student-layout">
      <Sidebar userRole="student" />
      <div className="student-content">
        <div className="student-header">
          <h1>✅ My Tasks</h1>
          <p>Track and update your assigned tasks</p>
        </div>

        <div className="task-stats">
          <div className="stat-item">
            <span className="stat-label">All</span>
            <span className="stat-number">{stats.all}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Pending</span>
            <span className="stat-number">{stats.pending}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">In Progress</span>
            <span className="stat-number">{stats.in_progress}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Completed</span>
            <span className="stat-number">{stats.completed}</span>
          </div>
        </div>

        <div className="filter-section">
          <h3>Filter by Status:</h3>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
              onClick={() => setFilterStatus('all')}
            >
              All Tasks
            </button>
            <button
              className={`filter-btn ${filterStatus === 'pending' ? 'active' : ''}`}
              onClick={() => setFilterStatus('pending')}
            >
              Pending
            </button>
            <button
              className={`filter-btn ${filterStatus === 'in_progress' ? 'active' : ''}`}
              onClick={() => setFilterStatus('in_progress')}
            >
              In Progress
            </button>
            <button
              className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`}
              onClick={() => setFilterStatus('completed')}
            >
              Completed
            </button>
          </div>
        </div>

        <div className="tasks-section">
          <div className="tasks-list">
            {filteredTasks.length > 0 ? (
              filteredTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  canDelete={false}
                />
              ))
            ) : (
              <div className="empty-state">
                <p>
                  {filterStatus === 'all'
                    ? 'No tasks assigned yet 📭'
                    : `No ${filterStatus.replace('_', ' ')} tasks 🎉`}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentTasks;
