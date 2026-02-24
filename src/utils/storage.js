// localStorage management utilities

// Initialize default data
export const initializeData = () => {
  if (!localStorage.getItem('users')) {
    const defaultUsers = [
      { id: 1, email: 'admin@teamsync.com', password: 'admin123', role: 'admin', name: 'Dr. Smith' },
      { id: 2, email: 'student1@teamsync.com', password: 'student123', role: 'student', name: 'John Doe' },
      { id: 3, email: 'student2@teamsync.com', password: 'student123', role: 'student', name: 'Jane Smith' },
      { id: 4, email: 'student3@teamsync.com', password: 'student123', role: 'student', name: 'Bob Johnson' },
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem('projects')) {
    localStorage.setItem('projects', JSON.stringify([]));
  }

  if (!localStorage.getItem('tasks')) {
    localStorage.setItem('tasks', JSON.stringify([]));
  }

  if (!localStorage.getItem('milestones')) {
    localStorage.setItem('milestones', JSON.stringify([]));
  }

  if (!localStorage.getItem('submissions')) {
    localStorage.setItem('submissions', JSON.stringify([]));
  }

  if (!localStorage.getItem('groupAssignments')) {
    localStorage.setItem('groupAssignments', JSON.stringify([]));
  }
};

// User functions
export const loginUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    return user;
  }
  return null;
};

export const logoutUser = () => {
  localStorage.removeItem('currentUser');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const getUsers = () => {
  return JSON.parse(localStorage.getItem('users') || '[]');
};

// Project functions
export const createProject = (projectData) => {
  const projects = JSON.parse(localStorage.getItem('projects') || '[]');
  const newProject = {
    id: Date.now(),
    ...projectData,
    createdAt: new Date().toISOString(),
    status: 'active',
    completedTasks: 0,
  };
  projects.push(newProject);
  localStorage.setItem('projects', JSON.stringify(projects));
  return newProject;
};

export const getProjects = () => {
  return JSON.parse(localStorage.getItem('projects') || '[]');
};

export const getProjectById = (id) => {
  const projects = getProjects();
  return projects.find(p => p.id === id);
};

export const updateProject = (id, updates) => {
  const projects = getProjects();
  const project = projects.find(p => p.id === id);
  if (project) {
    Object.assign(project, updates);
    localStorage.setItem('projects', JSON.stringify(projects));
    return project;
  }
  return null;
};

// Task functions
export const createTask = (taskData) => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  const newTask = {
    id: Date.now(),
    ...taskData,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  tasks.push(newTask);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  return newTask;
};

export const getTasks = () => {
  return JSON.parse(localStorage.getItem('tasks') || '[]');
};

export const getTasksByProject = (projectId) => {
  const tasks = getTasks();
  return tasks.filter(t => t.projectId === projectId);
};

export const getTasksByAssignee = (userId) => {
  const tasks = getTasks();
  return tasks.filter(t => t.assignedTo === userId);
};

export const updateTask = (id, updates) => {
  const tasks = getTasks();
  const task = tasks.find(t => t.id === id);
  if (task) {
    Object.assign(task, updates);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
  return task;
};

// Milestone functions
export const createMilestone = (milestoneData) => {
  const milestones = JSON.parse(localStorage.getItem('milestones') || '[]');
  const newMilestone = {
    id: Date.now(),
    ...milestoneData,
    createdAt: new Date().toISOString(),
  };
  milestones.push(newMilestone);
  localStorage.setItem('milestones', JSON.stringify(milestones));
  return newMilestone;
};

export const getMilestones = () => {
  return JSON.parse(localStorage.getItem('milestones') || '[]');
};

export const getMilestonesByProject = (projectId) => {
  const milestones = getMilestones();
  return milestones.filter(m => m.projectId === projectId);
};

export const updateMilestone = (id, updates) => {
  const milestones = getMilestones();
  const milestone = milestones.find(m => m.id === id);
  if (milestone) {
    Object.assign(milestone, updates);
    localStorage.setItem('milestones', JSON.stringify(milestones));
  }
  return milestone;
};

// Group Assignment functions
export const assignStudentToGroup = (projectId, studentId) => {
  const assignments = JSON.parse(localStorage.getItem('groupAssignments') || '[]');
  const newAssignment = {
    id: Date.now(),
    projectId,
    studentId,
    assignedAt: new Date().toISOString(),
  };
  assignments.push(newAssignment);
  localStorage.setItem('groupAssignments', JSON.stringify(assignments));
  return newAssignment;
};

export const getGroupAssignments = () => {
  return JSON.parse(localStorage.getItem('groupAssignments') || '[]');
};

export const getStudentsByProject = (projectId) => {
  const assignments = getGroupAssignments();
  const projectAssignments = assignments.filter(a => a.projectId === projectId);
  const users = getUsers();
  return projectAssignments.map(a => users.find(u => u.id === a.studentId)).filter(Boolean);
};

export const getProjectsByStudent = (studentId) => {
  const assignments = getGroupAssignments();
  const studentAssignments = assignments.filter(a => a.studentId === studentId);
  const projects = getProjects();
  return studentAssignments.map(a => projects.find(p => p.id === a.projectId)).filter(Boolean);
};

// Submission functions
export const submitProject = (submissionData) => {
  const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
  const newSubmission = {
    id: Date.now(),
    ...submissionData,
    submittedAt: new Date().toISOString(),
    status: 'pending',
  };
  submissions.push(newSubmission);
  localStorage.setItem('submissions', JSON.stringify(submissions));
  return newSubmission;
};

export const getSubmissions = () => {
  return JSON.parse(localStorage.getItem('submissions') || '[]');
};

export const getSubmissionsByProject = (projectId) => {
  const submissions = getSubmissions();
  return submissions.filter(s => s.projectId === projectId);
};

export const reviewSubmission = (submissionId, grade, remarks) => {
  const submissions = getSubmissions();
  const submission = submissions.find(s => s.id === submissionId);
  if (submission) {
    submission.status = 'reviewed';
    submission.grade = grade;
    submission.remarks = remarks;
    submission.reviewedAt = new Date().toISOString();
    localStorage.setItem('submissions', JSON.stringify(submissions));
  }
  return submission;
};

// Analytics functions
export const getProjectAnalytics = (projectId) => {
  const tasks = getTasksByProject(projectId);
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return {
    totalTasks,
    completedTasks,
    pendingTasks: tasks.filter(t => t.status === 'pending').length,
    inProgressTasks: tasks.filter(t => t.status === 'in-progress').length,
    progressPercentage: Math.round(progressPercentage),
  };
};

export const getDashboardAnalytics = () => {
  const projects = getProjects();
  const tasks = getTasks();
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;

  return {
    totalProjects: projects.length,
    completedTasks,
    pendingTasks,
    totalTasks: tasks.length,
  };
};
