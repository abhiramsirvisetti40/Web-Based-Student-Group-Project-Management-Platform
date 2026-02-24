# ⚡ Quick Start Guide - TeamSync

Get TeamSync up and running in 5 minutes!

## 🎯 Step 1: Prerequisites (1 minute)

Make sure you have:
- ✅ Node.js v14 or higher installed
- ✅ npm installed (comes with Node.js)
- ✅ Code editor (VS Code recommended)

**Check your setup:**
```bash
node --version    # Should show v14.0.0 or higher
npm --version     # Should show 6.0.0 or higher
```

## 📦 Step 2: Install Dependencies (2 minutes)

Navigate to the FSD folder and install:

```bash
cd FSD
npm install
```

This will install all required packages listed in `package.json`.

**Expected files to appear:**
- `node_modules/` folder (large folder)
- `package-lock.json` file

## 🚀 Step 3: Start the Application (1 minute)

```bash
npm start
```

**What happens:**
- Browser automatically opens to http://localhost:3000
- Application loads with a purple gradient design
- You see the landing page with "How It Works" section

## 🔐 Step 4: Login & Explore (1 minute)

### Login as Admin
1. Click "Get Started" button or go to Login page
2. Click **"Admin Demo"** button (auto-fills credentials)
3. Click **Login**
4. Explore Admin Dashboard

### Login as Student
1. Go back to Login page
2. Click any **"Student Demo"** button
3. Click **Login**
4. View your dashboard and tasks

## 📚 What to Try First

### Admin Tasks
- ✅ Go to "Create Project" - create a new project
- ✅ Go to "Task Management" - add tasks to project
- ✅ Go to "Milestone Management" - set milestones
- ✅ View "Admin Dashboard" - see analytics

### Student Tasks
- ✅ View "My Projects" on Dashboard
- ✅ Go to "My Tasks" - check assigned tasks
- ✅ Go to "Submit Project" - upload submission
- ✅ Track your progress percentage

## 🎓 Demo Credentials

Copy-paste these to login manually:

```
ADMIN:
Email:    admin@teamsync.com
Password: admin123

STUDENT 1:
Email:    student1@teamsync.com
Password: student123

STUDENT 2:
Email:    student2@teamsync.com
Password: student123

STUDENT 3:
Email:    student3@teamsync.com
Password: student123
```

## 🛠️ Useful Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Stop the server
Ctrl + C
```

## 📱 Access on Different Devices

### On Same Computer
- Desktop: http://localhost:3000
- Mobile in browser: Use your computer's IP address (e.g., http://192.168.1.100:3000)

### On Different Computer
Replace `localhost` with your computer's IP:
```
http://<your-ip>:3000
```

## 💾 Your Data

- All data is saved in browser's localStorage
- Data persists even after closing browser
- Clear browser cache to reset data
- No account needed - it's all local!

## ⚠️ Troubleshooting

**Port 3000 already in use?**
```bash
npm start -- --port 3001
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Still having issues?**
→ See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

## 📖 Learn More

- **Detailed Setup**: [README.md](./README.md)
- **Technical Details**: [BUILD_SUMMARY.md](./BUILD_SUMMARY.md)
- **All Documentation**: [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)

## 🎉 You're All Set!

Your TeamSync app is running. Start by:

1. Login as admin
2. Create your first project
3. Assign students
4. Create tasks
5. Submit as student
6. Grade submissions

**Happy learning! 🚀**
