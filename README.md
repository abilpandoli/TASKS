# TODO Application - Full Stack

A modern, full-stack TODO application built with Node.js/TypeScript backend and React frontend.

## Features

- **Task Management**: Create, update, delete, and mark tasks as complete
- **Deadlines**: Set and manage task deadlines with intuitive scheduling
- **Task Groups**: Organize tasks into custom groups/categories
- **Task Descriptions**: Add detailed descriptions to tasks
- **Authentication**: JWT-based authentication with secure password hashing
- **User Isolation**: Each user can only see and manage their own tasks
- **Smart Filtering**: View all tasks, today's tasks, or pending tasks
- **Responsive Design**: Mobile-friendly dark-themed UI

## Architecture & Design Choices

### Backend Architecture
- **Framework**: Express.js with TypeScript for type safety
- **Database**: SQLite with Prisma ORM for simplified data management
- **Authentication**: JWT tokens with bcryptjs for password hashing
- **Validation**: Input validation on all endpoints with error handling
- **Security**: Authorization middleware to ensure users can only access their data

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Bundler**: Vite for fast development and optimized builds
- **HTTP Client**: Axios with custom API service layer
- **State Management**: React Context API for global state
- **Styling**: Vanilla CSS with CSS variables for theming

### Database Schema
```
User (id, email, password, createdAt, updatedAt)
  ├── Tasks (multiple)
  └── TaskGroups (multiple)

Task (id, title, description, completed, deadline, groupId, userId)
TaskGroup (id, name, userId, createdAt, updatedAt)
```

## Security Considerations

1. **Password Security**: Passwords are hashed using bcryptjs with 10 salt rounds
2. **JWT Authentication**: Tokens expire after 7 days
3. **User Isolation**: Middleware verifies token and user ownership of resources
4. **SQL Injection**: Prisma ORM prevents SQL injection
5. **Input Validation**: All inputs are validated before processing
6. **Error Handling**: Errors don't leak sensitive information

## Performance Optimizations

1. **Database Indexing**: Unique indexes on (userId, name) for TaskGroup
2. **Query Optimization**: Selective field queries, avoid N+1 problems
3. **Deadline Sorting**: Tasks ordered by deadline in queries
4. **JWT Caching**: Token stored in localStorage to minimize login requests

## Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Backend Setup
```bash
cd TASKS

# Install dependencies
npm install

# Setup environment variables
# Edit .env file with your configuration

# Setup database
npm run setup-db

# Start development server
npm run dev

# Run tests
npm test
```

### Frontend Setup
```bash
cd TASKS/client

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## API Endpoints

### Authentication
- `POST /auth/signup` - Create new user account
- `POST /auth/login` - Login user

### Tasks
- `GET /tasks` - Get all user tasks
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get specific task
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

### Task Groups
- `GET /tasks/groups` - Get all user groups
- `POST /tasks/groups` - Create new group

## Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. User signs up with email/password
2. Password is hashed with bcryptjs
3. Login returns JWT token
4. Token is stored in localStorage
5. Token is sent in Authorization header for subsequent requests
6. Protected routes verify token before processing

## Project Structure

```
TASKS/
├── src/
│   ├── index.ts           # Express app setup
│   ├── middleware/
│   │   └── auth.ts        # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.ts        # Auth endpoints
│   │   └── tasks.ts       # Task endpoints
│   └── tests/
│       └── auth.test.ts   # Backend tests
├── prisma/
│   └── schema.prisma      # Database schema
├── client/
│   ├── src/
│   │   ├── App.tsx        # Main app component
│   │   ├── AppContext.tsx # Global state context
│   │   ├── AuthPage.tsx   # Login/signup page
│   │   ├── TaskForm.tsx   # Task creation form
│   │   ├── TaskList.tsx   # Task display component
│   │   ├── GroupForm.tsx  # Group creation form
│   │   ├── api.ts         # API client
│   │   ├── main.tsx       # React entry point
│   │   └── styles.css     # Global styles
│   └── vite.config.ts     # Vite configuration
├── package.json           # Backend dependencies
├── tsconfig.json          # TypeScript config
└── .env                   # Environment variables
```

## Testing

Backend tests are implemented using Vitest and cover:
- Password hashing and comparison
- JWT token creation and verification
- Task validation
- Group structure validation

Run tests with: `npm test`

## Future Enhancements

### Completed Features
- ✅ Basic task management (CRUD)
- ✅ Task deadlines
- ✅ Task grouping
- ✅ User authentication
- ✅ Task descriptions
- ✅ Task filtering

### Potential Enhancements (with more time)
- 🔄 **Offline Support**: Service Workers for PWA functionality
- 🔄 **Real-time Updates**: WebSocket integration for live task updates
- 🔄 **Better Auth**: OAuth2/Google Sign-in integration
- 🔄 **Task Priority Levels**: Add priority to tasks
- 🔄 **Recurring Tasks**: Create tasks that repeat
- 🔄 **Notifications**: Desktop notifications for deadlines
- 🔄 **Collaboration**: Share tasks with other users
- 🔄 **Data Export**: Export tasks as CSV/JSON
- 🔄 **Advanced Filtering**: Search, filter by tags, etc.
- 🔄 **Performance**: Implement caching strategies

## Development Notes

### Time Spent: ~3.5 hours
- Project setup and dependencies: 30 min
- Backend API development: 45 min
- Frontend component development: 60 min
- Styling and UI polish: 40 min
- Testing and integration: 25 min

### What Would Be Done With More Time
1. **Offline PWA**: Service workers for offline task management with IndexedDB
2. **Advanced Caching**: Implement caching strategies for better performance
3. **Real-time Updates**: WebSocket support for live task synchronization
4. **More Secure Auth**: Implement refresh tokens and more robust JWT handling
5. **Comprehensive Tests**: Integration tests for API endpoints
6. **Deployment**: Docker setup and cloud deployment configuration
7. **Admin Dashboard**: Task analytics and user management

## Running the Application

### Terminal 1 - Backend
```bash
cd TASKS
npm install
npm run setup-db  # First time only
npm run dev
# Server runs on http://localhost:3000
```

### Terminal 2 - Frontend
```bash
cd TASKS/client
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

## License

ISC

## Author

Full-stack TODO Application - Built as a technical challenge
