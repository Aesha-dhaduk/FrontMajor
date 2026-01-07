# Network Error Troubleshooting Guide

## Problem: "Network error. Please check your connection."

This error occurs when the frontend cannot reach the backend server. Here's how to fix it:

## 1. Check if Backend is Running

### Method 1: Check in Terminal
```bash
cd "c:/WEBSITE/Alexa Major/Alexaback"
node index.js
```

You should see:
```
DB CONNECTED SUCCESSFULLY
server is running
```

### Method 2: Check with Browser
Open your browser and go to: `http://localhost:9090`
You should see a message or no error (blank page is OK).

## 2. Check Port Conflicts

### Check what's running on port 9090:
```bash
netstat -ano | findstr :9090
```

If something else is using port 9090, either:
- Stop that service, OR
- Change your backend port in `.env` file

### Change Port in .env:
```env
PORT=9091
```

Then update frontend URLs to match:
- Registration: `http://localhost:9091/user/register`
- Login: `http://localhost:9091/user/login`

## 3. Check CORS Configuration

Your backend has CORS enabled, but let's verify:

### In your backend index.js, ensure:
```javascript
const cors = require("cors");

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
```

## 4. Check Firewall/Antivirus

### Windows Firewall:
1. Open Windows Defender Firewall
2. Allow Node.js/Node.exe through firewall
3. Allow port 9090 (both TCP/UDP)

### Antivirus Software:
- Temporarily disable antivirus and test
- Add exception for Node.js
- Add exception for port 9090

## 5. Check MongoDB Connection

### Verify MongoDB is running:
```bash
mongosh
# or
mongo
```

### Check connection string:
Your `.env` has:
```
DB_CONNECTION_STRING=mongodb+srv://manasvinakrani_db_user:Mongo12345@cluster0.ul9wadr.mongodb.net/myapp?retryWrites=true&w=majority
```

Test the connection:
```bash
node -e "
const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://manasvinakrani_db_user:Mongo12345@cluster0.ul9wadr.mongodb.net/myapp?retryWrites=true&w=majority')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB error:', err));
"
```

## 6. Frontend Debugging Steps

### Check Browser Console:
1. Open Developer Tools (F12)
2. Go to Console tab
3. Try registering/logging
4. Look for detailed error messages

### Check Network Tab:
1. Go to Network tab in DevTools
2. Look for failed requests to `localhost:9090`
3. Check response status and error messages

## 7. Common Solutions

### Solution A: Backend Not Running
```bash
cd "c:/WEBSITE/Alexa Major/Alexaback"
npm install
node index.js
```

### Solution B: Port Conflict
Change backend port to 3001:
```env
PORT=3001
```

Update frontend URLs:
```javascript
// In Registration.js and Login.js
axios.post("http://localhost:3001/user/register", userData)
axios.post("http://localhost:3001/user/login", { email, password })
```

### Solution C: CORS Issues
Add this to your backend:
```javascript
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## 8. Test Step by Step

### Step 1: Backend Only
```bash
curl -X POST http://localhost:9090/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"123456"}'
```

### Step 2: Frontend Only
1. Open browser DevTools
2. Go to Console tab
3. Try registration form
4. Check the "Attempting registration with data:" log

### Step 3: Full Test
1. Backend running on port 9090
2. Frontend running on port 3000
3. Try registration
4. Check both console logs

## 9. Quick Fix Checklist

- [ ] Backend server running (`node index.js`)
- [ ] MongoDB connected
- [ ] Correct port in frontend URLs
- [ ] No firewall blocking port 9090
- [ ] CORS properly configured
- [ ] Check browser console for errors

## 10. Alternative: Use Postman

Test your endpoints with Postman:
- POST `http://localhost:9090/user/register`
- POST `http://localhost:9090/user/login`

This will help isolate if the issue is frontend or backend related.
