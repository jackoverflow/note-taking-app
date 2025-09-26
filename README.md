# Note-Taking App

A full-stack note-taking application built with Next.js (frontend) and Express.js (backend) with PostgreSQL database and Prisma ORM.

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Prisma** - Database ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Joi** - Input validation

## Features

- ✅ User authentication (signup/login with JWT)
- ✅ CRUD operations for notes
- ✅ User isolation (users can only access their own notes)
- ✅ Input validation and error handling
- ✅ Database migrations with Prisma
- ✅ TypeScript throughout
- ✅ Security middleware (Helmet, CORS)

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/users` | Create user (signup) | ❌ |
| POST | `/api/login` | Login user | ❌ |
| POST | `/api/notes` | Create note | ✅ |
| GET | `/api/notes` | Get all user notes | ✅ |
| GET | `/api/notes/:id` | Get note by ID | ✅ |
| PATCH | `/api/notes/:id` | Update note | ✅ |
| DELETE | `/api/notes/:id` | Delete note | ✅ |
| GET | `/api/health` | Health check | ❌ |

## Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### 1. Setup Development Environment
```bash
# Clone and install dependencies
npm install

# Run setup script (creates .env from example)
npm run setup:dev
```

### 2. Configure Environment
Update `.env` file with your database credentials:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/notetaking_app"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3001
NODE_ENV=development
```

### 3. Database Setup
```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Optional: Open Prisma Studio
npm run db:studio
```

### 4. Start Development Servers
```bash
# Start both frontend and backend
npm run dev

# Or start separately:
npm run dev:frontend  # Next.js on http://localhost:3000
npm run dev:backend   # Express.js on http://localhost:3001
```

## Project Structure

```
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── backend/             # Express.js backend
│       ├── config/
│       │   └── database.ts  # Prisma client
│       ├── middleware/
│       │   ├── auth.ts      # JWT authentication
│       │   └── validation.ts # Input validation
│       ├── routes/
│       │   ├── auth.ts      # Login endpoint
│       │   ├── users.ts     # User registration
│       │   └── notes.ts     # Note CRUD operations
│       ├── types/
│       │   └── index.ts     # TypeScript types
│       ├── utils/
│       │   └── auth.ts      # Auth utilities
│       └── server.ts        # Express server
├── prisma/
│   └── schema.prisma        # Database schema
├── scripts/
│   └── setup-dev.js         # Development setup script
├── API.md                   # API documentation
├── tsconfig.json            # Frontend TypeScript config
├── tsconfig.backend.json    # Backend TypeScript config
└── package.json
```

## Database Schema

### User Model
- `id` - Unique identifier (CUID)
- `email` - Unique email address
- `password` - Hashed password
- `name` - Optional display name
- `createdAt`, `updatedAt` - Timestamps

### Note Model
- `id` - Unique identifier (CUID)
- `title` - Note title (required)
- `content` - Note content (optional)
- `userId` - Foreign key to User
- `createdAt`, `updatedAt` - Timestamps

## Authentication

The API uses JWT tokens for authentication. After login/signup, include the token in requests:

```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:3001/api/notes
```

## Development Scripts

```bash
# Development
npm run dev              # Start both frontend and backend
npm run dev:frontend     # Start Next.js only
npm run dev:backend      # Start Express.js only

# Database
npm run db:generate      # Generate Prisma client
npm run db:migrate       # Run migrations
npm run db:push          # Push schema to database
npm run db:studio        # Open Prisma Studio

# Production
npm run build            # Build Next.js
npm run build:backend    # Build Express.js
npm run start            # Start Next.js production
npm run start:backend    # Start Express.js production

# Setup
npm run setup:dev        # Initial development setup
```

## API Documentation

See [API.md](./API.md) for detailed API documentation with request/response examples.

## Security Features

- ✅ Password hashing with bcrypt (12 rounds)
- ✅ JWT tokens with expiration (7 days)
- ✅ Input validation with Joi
- ✅ CORS configuration
- ✅ Helmet security headers
- ✅ User isolation (users only access own data)
- ✅ Environment variable configuration

## Error Handling

The API provides consistent error responses:
- **400** - Validation errors
- **401** - Authentication required
- **403** - Invalid/expired token
- **404** - Resource not found
- **409** - Conflict (email already exists)
- **500** - Internal server error

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
