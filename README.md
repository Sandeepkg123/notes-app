# 📝 Notes App - Full-Stack Monorepo

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-brightgreen)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-5.0%2B-green)](https://www.mongodb.com/)

A modern full-stack notes application with **user authentication**, **secure data storage**, and **real-time synchronization**. Built with React and Express.js for maximum performance and developer experience.

**Quick Links:** [Backend API Docs](notes-backend/README.md) | [Features](#-features) | [Architecture](#-architecture) | [Contributing](#-contributing)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Notes App (Monorepo)               │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────────┐          ┌──────────────────┐ │
│  │  Frontend (React)│          │ Backend (Express)│ │
│  │   - Vite Build   │          │  - JWT Auth      │ │
│  │   - Components   │ ◄────────►  - MongoDB ODM   │ │
│  │   - Context API  │   HTTP   │  - Validators    │ │
│  │   - Tailwind CSS │          │  - Rate Limiter  │ │
│  └──────────────────┘          └──────────────────┘ │
│         Port 5173                    Port 5000       │
│                                                     │
│                  ┌─────────────────┐               │
│                  │ MongoDB Database│               │
│                  │  - Users        │               │
│                  │  - Notes        │               │
│                  └─────────────────┘               │
└─────────────────────────────────────────────────────┘
```

---

## ✨ Features

- **🔐 User Authentication** — Secure JWT-based authentication with bcrypt password hashing
- **📝 CRUD Notes** — Create, read, update, and delete personal notes
- **🔍 Search** — Quickly search your notes by title and content
- **⚡ Rate Limiting** — Protection against brute-force attacks (login: 5/15min, signup: 10/1hr)
- **🛡️ Input Validation** — Server-side validation for all user inputs
- **📱 Responsive UI** — Modern React components with Tailwind CSS
- **🔄 Real-time Updates** — Instant note synchronization across the app
- **🚀 Production Ready** — Deployable to Vercel with MongoDB Atlas integration

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **MongoDB** 5.0 or higher (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/YOUR_REPO/notes-app.git
cd notes-app

# Install dependencies for all packages
npm install
```

### 2. Setup Environment Variables

Create `.env` file in the `notes-backend` folder:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database-name
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

> **Get MongoDB Connection String:**
> 1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
> 2. Create a cluster and database named `Databasenotes`
> 3. Copy the connection string from "Connect" button
> 4. Replace `username`, `password`, and `database-name`

### 3. Run Development Servers

```bash
# Run both frontend and backend in parallel
npm run dev

# Backend runs on: http://localhost:5000
# Frontend runs on: http://localhost:5173
```

### 4. Access the Application

Open your browser and navigate to: **http://localhost:5173**

---

## 📁 Project Structure

```
notes-app/
├── 📄 package.json          # Root workspace configuration
├── 📄 README.md             # This file
├── 📋 LICENSE               # ISC License
│
├── 📁 notes-backend/        # Express API Server
│   ├── 📄 server.js         # Express app entry point
│   ├── 📄 .env              # Environment variables (create this)
│   ├── 📦 package.json      # Backend dependencies
│   ├── 📁 controllers/      # Route logic (auth, notes CRUD)
│   ├── 📁 models/           # MongoDB schemas (User, Note)
│   ├── 📁 routes/           # API endpoints (/auth, /notes)
│   ├── 📁 middleware/       # Auth, rate limiting, validation
│   ├── 📁 validators/       # Input validation rules
│   └── 📄 vercel.json       # Vercel deployment config
│
└── 📁 notes-frontend/       # React + Vite Frontend
    ├── 📄 index.html        # HTML entry point
    ├── 📄 vite.config.js    # Vite build configuration
    ├── 📦 package.json      # Frontend dependencies
    ├── 📁 src/
    │   ├── 📄 main.jsx      # React app entry (DOM render)
    │   ├── 📄 App.jsx       # Root component with routing
    │   ├── 📄 index.css     # Global styles
    │   ├── 📁 components/   # Reusable UI components
    │   │   ├── 📁 Auth/     # Login, Signup, ProtectedRoute
    │   │   ├── 📁 Notes/    # NotesList, NoteCard, CreateNote, EditNote
    │   │   └── 📁 Common/   # Header, Loading
    │   ├── 📁 context/      # React Context (AuthContext, NotesContext)
    │   ├── 📁 pages/        # Page components (LoginPage, DashboardPage)
    │   └── 📁 services/     # API clients (api.js, authService.js, noteService.js)
    └── 📁 public/           # Static assets
```

---

## 🛠️ Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Backend Framework** | Express.js | 5.2.1 | REST API server |
| **Database** | MongoDB | 5.0+ | NoSQL data store |
| **Database ODM** | Mongoose | 9.3.2 | Schema validation & queries |
| **Authentication** | JWT (jsonwebtoken) | 9.0.3 | Token-based auth |
| **Password Hashing** | bcryptjs | 3.0.3 | Secure password storage |
| **Rate Limiting** | express-rate-limit | 8.3.1 | Brute-force protection |
| **Input Validation** | express-validator | 7.3.1 | Request validation |
| **Schema Validation** | Joi | 18.1.1 | Data schema validation |
| **Environment Config** | dotenv | 17.3.1 | .env file support |
| **Dev Auto-Reload** | Nodemon | 3.1.14 | Auto-restart on changes |
| **---** | **---** | **---** | **---** |
| **Frontend Framework** | React | 19.2.4 | UI library |
| **Build Tool** | Vite | 8.0.3 | Fast build & dev server |
| **Routing** | React Router | 7.13.2 | Client-side navigation |
| **HTTP Client** | Axios | 1.14.0 | API requests with interceptors |
| **Styling** | Tailwind CSS | 4.2.2 | Utility-first CSS |
| **CSS Processor** | PostCSS | Latest | CSS transformations |

---

## 📖 API Documentation

For comprehensive API endpoint documentation, request/response examples, and authentication details, see:

### **[📚 Backend API Docs](notes-backend/README.md)**

Key endpoints:
- `POST /api/auth/signup` — Register new user
- `POST /api/auth/login` — Login and get JWT token
- `GET /api/notes` — Fetch all user's notes
- `POST /api/notes` — Create a new note
- `PUT /api/notes/:id` — Update a note
- `DELETE /api/notes/:id` — Delete a note
- `GET /api/notes/search?query=...` — Search notes

---

## 🔧 Available Commands

### Root Level

```bash
# Install dependencies across all packages
npm install

# Run frontend and backend in parallel (development)
npm run dev

# Build all packages for production
npm run build

# Backend only commands
npm run backend          # Start backend server only
npm run backend:dev      # Backend in watch mode

# Frontend only commands
npm run frontend         # Start frontend dev server only
npm run frontend:build   # Build frontend for production
```

### Backend Workspace

```bash
cd notes-backend

# Start dev server with auto-reload
npm run dev

# Or manually:
npx nodemon server.js
```

### Frontend Workspace

```bash
cd notes-frontend

# Start Vite dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔐 Security Features

| Feature | Details |
|---------|---------|
| **Password Hashing** | bcryptjs with 10 salt rounds — passwords never stored in plain text |
| **JWT Tokens** | 7-day expiration, Bearer token scheme in Authorization header |
| **Rate Limiting** | Login: 5 attempts/15min, Signup: 10 attempts/1hr — prevents brute-force |
| **Input Validation** | Email format, password requirements, title length limits |
| **CORS** | Cross-Origin Resource Sharing enabled for frontend origin |
| **User Isolation** | Notes filtered by userId — users can only access their own data |
| **Token Injection** | Axios interceptor automatically injects JWT in all requests |

> **See also:** [Backend Security Details](notes-backend/README.md#-security--middleware)

---

## 🚀 Deployment

### Deploy Frontend to Vercel

```bash
cd notes-frontend
npm install -g vercel
vercel
```

### Deploy Backend to Vercel

```bash
cd notes-backend
npm install -g vercel
vercel
```

The included `vercel.json` is pre-configured for backend deployment.

**Environment Variables on Vercel:**
- `MONGODB_URI` — Your MongoDB Atlas connection string
- `JWT_SECRET` — A strong random secret (use: `openssl rand -base64 32`)
- `NODE_ENV` — Set to `production`
- `PORT` — Vercel sets this automatically

> **Complete deployment guide:** See [Backend Deployment](notes-backend/README.md#-deployment)

---

## 🤝 Contributing

We welcome contributions from developers of all levels! Here's how to contribute:

### Code Style
- Use 2-space indentation
- Follow ESLint rules (frontend) and Node.js best practices (backend)
- Write meaningful variable and function names
- Add comments for complex logic

### Workflow

1. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feature/add-something
   # or
   git checkout -b fix/bug-description
   ```

2. **Make your changes** and test locally:
   ```bash
   npm run dev   # Ensure everything works
   ```

3. **Commit with clear messages**:
   ```bash
   git commit -m "feat: add note sharing feature"
   # or
   git commit -m "fix: resolve login token expiry issue"
   ```

   **Commit Types:**
   - `feat:` — New feature
   - `fix:` — Bug fix
   - `refactor:` — Code restructuring (no feature change)
   - `docs:` — Documentation updates
   - `test:` — Test additions or fixes

4. **Push and create a Pull Request**:
   ```bash
   git push origin feature/add-something
   ```

5. **Wait for review** — Maintainers will review and provide feedback

### Branch Naming Convention
- `feature/description` — New features
- `fix/description` — Bug fixes
- `refactor/description` — Code improvements
- `docs/description` — Documentation updates

### Testing Before PR
- ✅ Code runs without errors: `npm run dev`
- ✅ No console warnings or errors
- ✅ Features tested locally
- ✅ Code follows project style (2-space indent)

---

## 📞 Support & Troubleshooting

### Common Issues

**Q: "MongoDB connection failed"**
- Verify `MONGODB_URI` in `.env` is correct
- Check that MongoDB cluster is accessible (whitelist your IP in MongoDB Atlas)
- See [Backend Troubleshooting](notes-backend/README.md#-troubleshooting)

**Q: "Port 5000 already in use"**
- Change `PORT` in `.env` to an available port (e.g., `5001`)
- Or kill the process using port 5000

**Q: "JWT verification failed on frontend"**
- Ensure token is stored correctly in localStorage
- Check that `JWT_SECRET` matches between login and token verification

For more issues, see: [Backend Troubleshooting Guide](notes-backend/README.md#-troubleshooting)

---

## 📄 License

This project is licensed under the **ISC License** — see the [LICENSE](LICENSE) file for details.

---

## 🎓 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Mongoose Guide](https://mongoosejs.com/)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [JWT.io](https://jwt.io/) — Understanding JSON Web Tokens

---

Made with ❤️ | Last updated: April 2026
