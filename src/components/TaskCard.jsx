import React from 'react';
import '../styles/TaskCard.css';

const TaskCard = ({ task, onStatusChange, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'in-progress':
        return '#FF9800';
      case 'pending':
        return '#f44336';
      default:
        return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in-progress':
        return '⏳';
      case 'pending':
        return '⏹️';
      default:
        return '❓';
    }
  };

  const handleStatusChange = (newStatus) => {
    if (onStatusChange) {
      onStatusChange(task.id, newStatus);
    }
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h4 className="task-title">{task.title}</h4>
        <span className="task-priority" style={{ backgroundColor: task.priority === 'high' ? '#f44336' : task.priority === 'medium' ? '#FF9800' : '#4CAF50' }}>
          {task.priority}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <span className="task-assigned-to">👤 {task.assignedToName || 'Unassigned'}</span>
        <span className="task-deadline">📅 {new Date(task.deadline).toLocaleDateString()}</span>
      </div>

      <div className="task-status">
        <span style={{ color: getStatusColor(task.status) }}>
          {getStatusIcon(task.status)} {task.status.toUpperCase()}
        </span>
      </div>

      {onStatusChange && (
        <div className="task-actions">
          <select
            value={task.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="status-select"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      )}

      {onDelete && (
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          🗑️ Delete
        </button>
      )}
    </div>
  );
};

export default TaskCard;
