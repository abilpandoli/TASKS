# Quick Start Guide

## System Requirements
- Node.js 18 or higher
- npm or yarn
- Git (optional, for version control)

## Installation (Windows/Mac/Linux)

### Step 1: Install Backend Dependencies
```bash
cd TASKS
npm install
```

### Step 2: Setup Database
```bash
npm run setup-db
```

This will:
- Create SQLite database at `prisma/dev.db`
- Run all migrations
- Create User, Task, and TaskGroup tables

### Step 3: Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

## Running the Application

### Terminal 1 - Start Backend Server
```bash
npm run dev
# Server will run on http://localhost:3000
```

### Terminal 2 - Start Frontend Development Server
```bash
cd client
npm run dev
# Frontend will run on http://localhost:5173
```

## First Steps

1. **Create Account**: Sign up with any email and password
2. **Create Task**: Enter a title in the form and click "Add Task"
3. **Set Deadline**: Use the datetime picker to set a task deadline
4. **Create Group**: Click on "Groups" tab and create a task group
5. **Assign to Group**: When creating a task, select a group from dropdown
6. **Mark Complete**: Click the checkbox next to a task to mark it done
7. **Filter Tasks**: Use tabs to view All, Today's, or Pending tasks

## Test Users

After running `npm run setup-db`, you can create test accounts:
- Email: `test@example.com`, Password: `password123`
- Email: `user@example.com`, Password: `secret456`

## Build for Production

### Backend
```bash
npm run build
npm start
```

### Frontend
```bash
cd client
npm run build
# Outputs to client/dist
```

## Troubleshooting

### Database errors
- Delete `prisma/dev.db` and re-run `npm run setup-db`

### Port already in use
- Backend: Change `PORT` in `.env` file
- Frontend: Vite will ask to use next available port

### CORS errors
- Make sure both servers are running
- Check `.env` file has correct database path

### Module not found errors
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

## API Testing with cURL

### Sign Up
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
# Returns: {"message":"Login successful","token":"<jwt_token>","userId":1}
```

### Get Tasks
```bash
curl -X GET http://localhost:3000/tasks \
  -H "Authorization: Bearer <token>"
```

### Create Task
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"My Task","description":"Task details","deadline":"2026-12-31T23:59:59Z"}'
```

## Project Structure

```
TASKS/
├── src/                    # Backend source code
│   ├── index.ts           # Express app entry
│   ├── middleware/        # Authentication
│   ├── routes/            # API endpoints
│   └── tests/             # Unit tests
├── client/                # React frontend
│   ├── src/              # React components
│   ├── index.html        # HTML entry point
│   └── vite.config.ts    # Build config
├── prisma/               # Database schema
│   └── schema.prisma     # Data models
├── package.json          # Backend dependencies
├── .env                  # Environment variables
└── README.md             # Full documentation
```

## Key Features

✨ **Task Management**
- Create, edit, delete, mark tasks complete
- Add descriptions and deadlines
- Sort by deadline automatically

📦 **Task Groups**
- Organize tasks by category (Work, Personal, etc.)
- View task count per group
- Assign tasks to groups

🔐 **Security**
- Secure password hashing (bcryptjs)
- JWT authentication (7-day tokens)
- User isolation on all data

🎨 **User Interface**
- Dark theme with modern design
- Mobile responsive layout
- Intuitive navigation

⚡ **Performance**
- Lightweight React components
- Optimized API queries
- Client-side caching with localStorage

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review SECURITY_PERFORMANCE.md for deployment info
3. Check git history: `git log --oneline`

Happy task management! 📝
