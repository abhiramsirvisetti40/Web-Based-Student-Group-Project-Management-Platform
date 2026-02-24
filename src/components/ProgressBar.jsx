import React from 'react';
import '../styles/ProgressBar.css';

const ProgressBar = ({ progress, label = 'Progress' }) => {
  return (
    <div className="progress-container">
      <div className="progress-label">
        <span>{label}</span>
        <span className="progress-value">{Math.round(progress)}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
};

export default ProgressBar;
