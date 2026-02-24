import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { initializeData } from './utils/storage';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import CreateProject from './pages/CreateProject';
import TaskManagement from './pages/TaskManagement';
import MilestoneManagement from './pages/MilestoneManagement';
import SubmissionReview from './pages/SubmissionReview';
import StudentDashboard from './pages/StudentDashboard';
import StudentTasks from './pages/StudentTasks';
import StudentSubmission from './pages/StudentSubmission';

// Styles
import './styles/App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize mock data on app start
    initializeData();
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading TeamSync...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app-layout">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requiredRole="admin">
                <>
                  <Navbar />
                  <AdminDashboard />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/create-project"
            element={
              <ProtectedRoute requiredRole="admin">
                <>
                  <Navbar />
                  <CreateProject />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/tasks"
            element={
              <ProtectedRoute requiredRole="admin">
                <>
                  <Navbar />
                  <TaskManagement />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/milestones"
            element={
              <ProtectedRoute requiredRole="admin">
                <>
                  <Navbar />
                  <MilestoneManagement />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/submissions"
            element={
              <ProtectedRoute requiredRole="admin">
                <>
                  <Navbar />
                  <SubmissionReview />
                </>
              </ProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute requiredRole="student">
                <>
                  <Navbar />
                  <StudentDashboard />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/tasks"
            element={
              <ProtectedRoute requiredRole="student">
                <>
                  <Navbar />
                  <StudentTasks />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/submit"
            element={
              <ProtectedRoute requiredRole="student">
                <>
                  <Navbar />
                  <StudentSubmission />
                </>
              </ProtectedRoute>
            }
          />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
