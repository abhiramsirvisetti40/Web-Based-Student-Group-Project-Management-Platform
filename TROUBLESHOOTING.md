# 🔧 Troubleshooting Guide - TeamSync

Solutions to common issues and problems.

## 🚨 Installation Issues

### Issue: npm install fails

**Error:** `npm ERR! code ERESOLVE`

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install

# If still fails, try with legacy peer deps flag
npm install --legacy-peer-deps

# Or reset and reinstall completely
rm -rf node_modules package-lock.json
npm install
```

### Issue: Node.js version not compatible

**Error:** `npm notice requires node...`

**Solutions:**
1. Check your Node.js version:
   ```bash
   node --version
   ```
2. If < 14, update Node.js from https://nodejs.org/
3. Verify npm updated:
   ```bash
   npm --version
   ```

### Issue: Permission denied when installing

**Error:** `EACCES: permission denied`

**Solutions (macOS/Linux):**
```bash
# Option 1: Use sudo
sudo npm install

# Option 2: Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH

# Option 3: Use nvm (Node Version Manager)
# See https://github.com/nvm-sh/nvm
```

## 🚀 Startup Issues

### Issue: Port 3000 already in use

**Error:** `Port 3000 is already in use`

**Solutions:**
```bash
# Run on different port
npm start -- --port 3001

# Or kill process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Issue: Browser doesn't auto-open

**Solution:**
Manually navigate to: http://localhost:3000

### Issue: Blank white page after startup

**Solutions:**
1. Clear browser cache:
   - Press `Ctrl+Shift+Delete` (Windows/Linux)
   - Press `Cmd+Shift+Delete` (macOS)
   - Select "All time"
   - Clear cache and cookies

2. Hard refresh:
   - Press `Ctrl+Shift+R` (Windows/Linux)
   - Press `Cmd+Shift+R` (macOS)

3. Check browser console for errors:
   - Press `F12` to open DevTools
   - Go to Console tab
   - Look for error messages

## 🔐 Login Issues

### Issue: Login button doesn't work

**Solutions:**
1. Check if credentials are correct:
   - Admin: `admin@teamsync.com` / `admin123`
   - Student: `student1@teamsync.com` / `student123`

2. Clear browser storage:
   - Open DevTools (`F12`)
   - Go to Application/Storage tab
   - Click "Local Storage"
   - Select your URL and click "Clear"
   - Reload page

3. Check localStorage:
   ```javascript
   // In browser console:
   console.log(localStorage.getItem('users'));
   ```

### Issue: Can't login - "Invalid credentials"

**Solution:**
Make sure you're using exact credentials. Copy from [QUICK_START.md](./QUICK_START.md)

### Issue: Logged in but redirected to login

**Solution:**
1. Clear localStorage:
   ```javascript
   localStorage.clear();
   location.reload();
   ```

2. Try logging in again with demo credentials

## 📊 Data & Display Issues

### Issue: No data showing in dashboard

**Solution:**
Data isn't initialized. In browser console, run:
```javascript
// Import from storage.js (simplified):
JSON.parse(localStorage.getItem('projects') || '[]').length
```

If returns 0, data needs initialization:
```javascript
// Refresh page - it auto-initializes
location.reload();
```

### Issue: Created project/task disappeared

**Solution:**
Likely a browser localStorage issue:

1. Check if localStorage is enabled:
   - Some browsers have private mode that disables it
   - Check browser settings
   - Disable private/incognito mode

2. Check storage quota:
   ```javascript
   navigator.storage.estimate().then(estimate => {
     console.log(`Used: ${estimate.usage} / ${estimate.quota}`);
   });
   ```

### Issue: Progress bar shows 0%

**Solution:**
- Ensure tasks are created for the project
- Update task statuses to "completed"
- Progress calculates: (completed tasks / total tasks) × 100

### Issue: Student not assigned to project

**Solution:**
1. Go to "Create Project" page (admin only)
2. In the student checkbox grid, ensure student is checked
3. Click "Create Project"
4. Verify in project details

## 🎨 Styling & Display Issues

### Issue: Page looks broken or misaligned

**Solutions:**
1. Clear cache and refresh:
   - `Ctrl+Shift+Delete` → Clear all → Refresh
   - Or: `Ctrl+Shift+R`

2. Check browser zoom:
   - Should be at 100%
   - Use `Ctrl+0` to reset zoom

3. Resize browser window:
   - Some responsive issues only show at certain sizes

4. Try different browser:
   - Chrome, Firefox, Safari, Edge

### Issue: Sidebar not appearing

**Solution:**
- Desktop: Should always show
- Mobile: Click hamburger menu icon
- If not visible, resize browser window

### Issue: Colors look different

**Solutions:**
1. Check for browser extensions that modify colors
2. Disable dark mode in browser settings
3. Try in incognito/private mode

### Issue: Mobile app is cut off

**Solutions:**
1. Check device zoom is at 100%
2. Rotate device to landscape
3. Try in landscape mode
4. Refresh page on mobile

## 🖱️ Interaction Issues

### Issue: Buttons don't respond

**Solutions:**
1. Check JavaScript is enabled:
   - Most browsers: Settings → Privacy & Security
   - Ensure JavaScript is allowed

2. Try different browser:
   - Issue might be browser-specific

3. Check browser console for errors:
   - Press `F12`
   - Go to Console tab
   - Look for red error messages

### Issue: Form won't submit

**Solutions:**
1. Ensure all required fields are filled (marked with *)
2. Check form validation errors below fields
3. Try different inputs
4. Clear form and try again

### Issue: Can't select students for project

**Solution:**
- Click the checkbox next to student name
- Checkbox should show blue checkmark
- Selected students show count at bottom
- Click "Create Project" to save

## 🔄 Routing & Navigation

### Issue: Page not found (404)

**Solution:**
- You're navigating to a wrong URL
- Use sidebar menu links instead
- Or go to home and use navigation

### Issue: Redirected to login unexpectedly

**Solutions:**
1. Your session expired (token lost)
2. Role changed (switched browsers/tabs)
3. localStorage cleared

**Fix:** Log in again with credentials

### Issue: Sidebar links don't work

**Solutions:**
1. Ensure sidebar is open (click toggle if needed)
2. Mobile: May need to click toggle first
3. Try refreshing page: `F5`

## 💾 localStorage Issues

### Issue: Can't clear data manually

**Solution:**
Use browser DevTools:
1. Press `F12` to open DevTools
2. Go to "Application" or "Storage" tab
3. Click "Local Storage"
4. Right-click your URL
5. Select "Clear"
6. Refresh page

**Or in console:**
```javascript
localStorage.clear();
location.reload();
```

### Issue: localStorage full

**Error:** `QuotaExceededError`

**Solution:**
Most browsers allow 5-10MB. If full:
```javascript
// Check size
navigator.storage.estimate().then(e => {
  console.log(`Used: ${(e.usage/1024/1024).toFixed(2)}MB`);
});

// Clear old data
localStorage.clear();
```

### Issue: Data not persisting after reload

**Solutions:**
1. Ensure localStorage is enabled:
   - Check browser settings
   - Not in private/incognito mode

2. Check if data exists:
   ```javascript
   Object.keys(localStorage).length > 0
   ```

3. Try different browser to verify it's browser-specific

## 🔍 Browser DevTools Debugging

### Open DevTools
- Windows/Linux: `F12` or `Ctrl+Shift+I`
- macOS: `Cmd+Option+I`

### Console Debugging
```javascript
// Check current user
console.log(JSON.parse(localStorage.getItem('currentUser')));

// Check all projects
console.log(JSON.parse(localStorage.getItem('projects')));

// Check all tasks
console.log(JSON.parse(localStorage.getItem('tasks')));

// Check storage size
navigator.storage.estimate().then(e => console.log(e));
```

### Network Debugging
1. Open DevTools → Network tab
2. Reload page
3. Check for failed requests (red items)
4. Note: All requests should be fast (local app)

### Storage Debugging
1. Open DevTools → Application/Storage tab
2. Go to Local Storage
3. View all stored keys and values
4. Can delete individual keys here

## 🆘 Still Having Issues?

### Step 1: Clear Everything
```javascript
// In browser console:
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Step 2: Check Basics
- ✅ Node.js and npm installed?
- ✅ In correct folder? (FSD)
- ✅ npm install succeeded?
- ✅ Port 3000 available?

### Step 3: Verify Installation
See [SETUP_VERIFICATION.md](./SETUP_VERIFICATION.md)

### Step 4: Re-install
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

## 📞 Getting Help

1. **Check Documentation**
   - [README.md](./README.md) - Full guide
   - [QUICK_START.md](./QUICK_START.md) - Setup guide
   - [BUILD_SUMMARY.md](./BUILD_SUMMARY.md) - Technical details

2. **Search DevTools**
   - Open Console (F12)
   - Look for error messages
   - Search for keywords

3. **Test Systematically**
   - Try logging in as different roles
   - Try different browsers
   - Try incognito/private mode
   - Try different device

4. **Reset Application**
   - Clear localStorage completely
   - Close browser completely
   - Reopen and start fresh

## 🎓 Common Beginner Mistakes

❌ Running npm start in wrong folder
✅ Navigate to FSD folder first: `cd FSD`

❌ Not waiting for npm install to complete
✅ Wait for "npm notice" message before npm start

❌ Forgetting to click checkbox for students
✅ Must check student box before creating project

❌ Trying to access admin pages as student
✅ Log in with correct role

❌ Expecting data to sync across browsers
✅ Each browser has its own localStorage

## ✨ Performance Tips

If app feels slow:
1. Clear browser cache
2. Close other tabs
3. Restart browser
4. Disable browser extensions
5. Try different browser

## 🐛 Report Bugs

If you find a bug:
1. Note exact steps to reproduce
2. Check browser console for errors
3. Try in another browser
4. Check documentation first

---

**Can't find solution? Verify setup is correct first using [SETUP_VERIFICATION.md](./SETUP_VERIFICATION.md)!**
