# TeamSync - Complete React Application

A fully functional web application for managing student group projects with role-based access control, task management, and progress tracking.

## 🎯 Project Overview

TeamSync is a modern, responsive React application designed to help educators and students collaborate on group projects. The application features an intuitive admin dashboard for project management and a dedicated student interface for tracking progress and submitting work.

## ✨ Key Features

### Admin Features
- **Dashboard Analytics** - View total projects, tasks, and completion rates
- **Project Management** - Create projects and assign students to teams
- **Task Management** - Create, assign, and track project tasks
- **Milestone Tracking** - Set and monitor project milestones
- **Submission Review** - Grade and provide feedback on student submissions
- **Progress Analytics** - Monitor individual project and team progress

### Student Features
- **Personal Dashboard** - View assigned projects and overall progress
- **Task Tracking** - See assigned tasks with priority and deadline information
- **Project Submission** - Upload final projects with notes and track submission status
- **Progress Visualization** - Monitor completion percentage with visual progress bars
- **Responsive Interface** - Full functionality on mobile, tablet, and desktop

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**
   ```bash
   cd FSD
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open browser**
   - Application will automatically open at `http://localhost:3000`

### Demo Credentials

**Admin Account:**
- Email: `admin@teamsync.com`
- Password: `admin123`

**Student Accounts:**
- Email: `student1@teamsync.com` / Password: `student123`
- Email: `student2@teamsync.com` / Password: `student123`
- Email: `student3@teamsync.com` / Password: `student123`

## 📁 Project Structure

```
FSD/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── DashboardCard.jsx
│   │   ├── TaskCard.jsx
│   │   ├── ProgressBar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/                  # Page components
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── CreateProject.jsx
│   │   ├── TaskManagement.jsx
│   │   ├── MilestoneManagement.jsx
│   │   ├── SubmissionReview.jsx
│   │   ├── StudentDashboard.jsx
│   │   ├── StudentTasks.jsx
│   │   └── StudentSubmission.jsx
│   ├── styles/                 # CSS files
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Navbar.css
│   │   ├── Sidebar.css
│   │   ├── DashboardCard.css
│   │   ├── TaskCard.css
│   │   ├── ProgressBar.css
│   │   ├── HomePage.css
│   │   ├── LoginPage.css
│   │   ├── AdminDashboard.css
│   │   ├── CreateProject.css
│   │   ├── TaskManagement.css
│   │   ├── MilestoneManagement.css
│   │   ├── SubmissionReview.css
│   │   ├── StudentDashboard.css
│   │   ├── StudentTasks.css
│   │   └── StudentSubmission.css
│   ├── utils/
│   │   └── storage.js          # Data management and localStorage utilities
│   ├── App.js                  # Main app component with routing
│   └── index.js                # Application entry point
├── package.json                # Project dependencies
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 🏗️ Architecture

### Components

1. **Navbar** - Top navigation bar with user info and logout button
2. **Sidebar** - Collapsible navigation menu with role-based links
3. **DashboardCard** - Reusable analytics card component
4. **TaskCard** - Task display with status management
5. **ProgressBar** - Visual progress indicator with percentage
6. **ProtectedRoute** - Route wrapper for role-based access control

### Pages

**Public Pages:**
- **HomePage** - Landing page with feature overview
- **LoginPage** - Authentication with demo credentials

**Admin Pages:**
- **AdminDashboard** - Project analytics and overview
- **CreateProject** - Project creation and student assignment
- **TaskManagement** - Task creation and management
- **MilestoneManagement** - Milestone tracking
- **SubmissionReview** - Grade submissions

**Student Pages:**
- **StudentDashboard** - Personal project overview
- **StudentTasks** - Task tracking and filtering
- **StudentSubmission** - Project submission interface

### Utilities

**storage.js** - Complete localStorage management:
- Authentication (login, logout, getCurrentUser)
- Projects CRUD operations
- Task management
- Milestone tracking
- Submission handling
- Group assignments
- Analytics calculations
- Data initialization

## 🎨 Design System

### Color Scheme
- **Primary Gradient**: #667eea → #764ba2 (Purple)
- **Success**: #10b981 (Green)
- **Warning**: #f97316 (Orange)
- **Error**: #ef4444 (Red)
- **Background**: #f5f5f5 (Light Gray)

### Responsive Design
- Desktop: Full sidebar navigation, multi-column grids
- Tablet: Optimized spacing, 2-column layouts
- Mobile: Single column, collapsible sidebar, touch-friendly buttons

## 📊 Data Management

All data is persisted using browser localStorage:
- No backend server required
- Data persists across browser sessions
- Automatic initialization with sample data
- Full CRUD operations for all entities

### Data Models

**User**
```javascript
{
  id: number,
  name: string,
  email: string,
  password: string,
  role: "admin" | "student"
}
```

**Project**
```javascript
{
  id: number,
  name: string,
  description: string,
  deadline: string (date),
  status: string,
  studentCount: number,
  createdAt: string (date)
}
```

**Task**
```javascript
{
  id: number,
  projectId: number,
  title: string,
  description: string,
  assignedTo: number,
  assignedToName: string,
  deadline: string (date),
  priority: "low" | "medium" | "high",
  status: "pending" | "in_progress" | "completed"
}
```

**Submission**
```javascript
{
  id: number,
  projectId: number,
  studentId: number,
  fileName: string,
  notes: string,
  status: "pending" | "reviewed",
  grade: string,
  remarks: string,
  submittedAt: string (date)
}
```

## 🔐 Authentication & Authorization

- **Login**: Email/password authentication via localStorage
- **Session**: Current user stored in localStorage
- **Role-based Access**: Admin and Student roles
- **Protected Routes**: Automatic redirection for unauthorized access

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run eject`
**Note: this is a one-way operation. Once you eject, you can't go back!**

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The build folder contains optimized production files ready for deployment.

### Deploy to Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Automatic deployment on push

### Deploy to Netlify
1. Build locally: `npm run build`
2. Drag and drop `build` folder to Netlify
3. Or connect GitHub for automatic deployments

## 🔄 Workflow Examples

### Admin Workflow
1. Login with admin credentials
2. Create a new project on "Create Project" page
3. Assign students to the project
4. Create tasks in "Task Management"
5. Set milestones in "Milestone Management"
6. Review student submissions in "Submission Review"

### Student Workflow
1. Login with student credentials
2. View assigned projects on "Dashboard"
3. Check tasks in "My Tasks"
4. Update task status as you progress
5. Submit completed project in "Submit"
6. View feedback from grading

## ⚙️ Configuration

No configuration files needed! The application works out of the box with sensible defaults.

### Customize Data
Edit `initializeData()` function in `src/utils/storage.js` to change:
- Demo user accounts
- Sample projects
- Initial tasks
- Default milestones

## 📝 Code Examples

### Creating a New Project (Admin)
```javascript
const newProject = createProject({
  name: "AI Research",
  description: "Building an AI model",
  deadline: "2024-03-15",
  status: "active"
});
```

### Assigning a Task
```javascript
const newTask = createTask({
  projectId: 1,
  title: "Data Collection",
  priority: "high",
  deadline: "2024-03-10",
  assignedTo: 2
});
```

### Updating Task Status (Student)
```javascript
updateTask(taskId, { status: "completed" });
```

### Submitting a Project (Student)
```javascript
const submission = submitProject({
  projectId: 1,
  studentId: 2,
  fileName: "project-final.zip",
  notes: "Completed all requirements"
});
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm start -- --port 3001
```

### Clear All Data
```javascript
// In browser console:
localStorage.clear();
location.reload();
```

### Dependencies Not Installed
```bash
rm -rf node_modules package-lock.json
npm install
```

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for more solutions.

## 📚 Additional Documentation

- **[QUICK_START.md](./QUICK_START.md)** - 5-minute setup guide
- **[BUILD_SUMMARY.md](./BUILD_SUMMARY.md)** - Detailed technical summary
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common issues and solutions
- **[SETUP_VERIFICATION.md](./SETUP_VERIFICATION.md)** - Installation checklist
- **[DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)** - Complete documentation index

## 🔒 Security Notes

- **⚠️ Demo Only**: This is a demonstration application using localStorage
- **⚠️ No Encryption**: Passwords are stored in plaintext (for demo purposes only)
- **⚠️ Frontend Only**: No backend validation or database
- **⚠️ Client-Side Auth**: Authentication happens in the browser

For production use:
- Implement a secure backend server
- Use proper authentication (JWT, OAuth)
- Encrypt sensitive data
- Add database with proper security
- Implement HTTPS
- Add CORS protection

## 📞 Support

For issues or questions:
1. Check the troubleshooting guide
2. Review the documentation files
3. Examine the code comments
4. Test with demo credentials

## 📄 License

This project is provided as-is for educational purposes.

## ✨ Future Enhancements

Potential features to add:
- Backend API with Node.js/Express
- Real database (MongoDB, PostgreSQL)
- User notifications and emails
- File upload functionality
- Real-time collaboration with WebSockets
- Advanced analytics and reporting
- Calendar view for deadlines
- Team chat/messaging
- Document sharing and comments
- CI/CD integration

## 🎓 Learning Resources

Built with:
- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [CSS3 Guide](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

---

**Happy developing! 🚀**
