# 📝 Notes Backend API Documentation

[![Node.js](https://img.shields.io/badge/Node.js-19%2B-brightgreen)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.2.1-black)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-5.0%2B-green)](https://www.mongodb.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

A robust, production-ready REST API for the Notes App built with **Express.js** and **MongoDB**. Features JWT authentication, rate limiting, input validation, and comprehensive error handling.

**Quick Reference:** [API Endpoints](#-api-endpoints) | [Setup Guide](#-setup--installation) | [Security](#-security--middleware) | [Deployment](#-deployment) | [Troubleshooting](#-troubleshooting)

---

## 🏗️ Architecture Overview

```
User Request
    ↓
  CORS Handler
    ↓
  Rate Limiter (middleware/rateLimiter.js)
    ↓
  Request Validator (middleware/validators.js)
    ↓
  JWT Auth (middleware/auth.js) [If required]
    ↓
  Route Handler → Controller → MongoDB
    ↓
  Format Response
    ↓
  Send to Client
```

---

## 🚀 Setup & Installation

### Prerequisites

| Requirement | Version | Installation |
|-------------|---------|--------------|
| **Node.js** | 18.x or higher | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.x or higher | Comes with Node.js |
| **MongoDB** | 5.0 or higher | [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) (recommended) |

### Step 1: Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/notes-backend.git
cd notes-backend
```

### Step 2: Install Dependencies

```bash
npm install
```

**Key Dependencies:**
- `express` — Web framework
- `mongoose` — MongoDB ODM (Object Document Mapper)
- `jsonwebtoken` — JWT authentication
- `bcryptjs` — Password hashing
- `express-rate-limit` — Rate limiting
- `express-validator` — Input validation
- `dotenv` — Environment configuration
- `nodemon` — Development auto-reload

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/Databasenotes?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d
```

**Environment Variables Reference:**

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` | ✅ Yes |
| `PORT` | Server port number | `5000` | ❌ Optional (default: 5000) |
| `NODE_ENV` | Environment type | `development` or `production` | ✅ Yes |
| `JWT_SECRET` | Secret key for signing JWTs (use random string!) | `openssl rand -base64 32` | ✅ Yes |
| `JWT_EXPIRY` | Token expiration time | `7d` (7 days) | ✅ Yes |

**Getting MongoDB Connection String:**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and log in
3. Create a new cluster (default settings are fine)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<username>`, `<password>`, and `<database>` with your credentials
7. Paste into `MONGODB_URI` in `.env`

### Step 4: Start Development Server

```bash
# With auto-reload on file changes (recommended)
npm run dev

# Or manually start with Node.js
node server.js
```

**Expected Output:**
```
❯ npm run dev

> notes-backend@1.0.0 dev
> nodemon server.js

[nodemon] 3.1.14
[nodemon] to restart at any time, type `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,json
Server running on port 5000
Connected to MongoDB
```

✅ Server is ready! Visit: `http://localhost:5000`

---

## 📚 API Endpoints

### Base URL
```
http://localhost:5000/api
```

**Authentication:** Most endpoints require a JWT token in the `Authorization` header.

```bash
Authorization: Bearer <your_jwt_token_here>
```

---

### 🔐 Authentication Endpoints

#### Register New User

```http
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Request Parameters:**
| Field | Type | Length | Required | Validation |
|-------|------|--------|----------|-----------|
| `email` | string | 1-255 | ✅ Yes | Valid email format, must be unique |
| `password` | string | 8-128 | ✅ Yes | Min 8 chars, requires uppercase, lowercase, number, special char |

**Success Response (201 Created):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI...",
  "user": {
    "_id": "65f123456789abcdef000001",
    "email": "user@example.com"
  }
}
```

**Error Responses:**

```json
// 400 - Invalid email or password
{
  "errors": [
    { "msg": "Invalid email" },
    { "msg": "Password must contain uppercase, lowercase, number, and special character" }
  ]
}

// 409 - Email already exists
{
  "message": "Email already registered"
}

// 429 - Too many signup attempts
{
  "message": "Too many signup attempts, please try again later"
}
```

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Test@1234"
  }'
```

**Example (JavaScript/Axios):**
```javascript
const axios = require('axios');

const response = await axios.post('http://localhost:5000/api/auth/signup', {
  email: 'john@example.com',
  password: 'Test@1234'
});

console.log(response.data.token); // JWT token for future requests
localStorage.setItem('token', response.data.token);
```

---

#### Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Request Parameters:**
| Field | Type | Required |
|-------|------|----------|
| `email` | string | ✅ Yes |
| `password` | string | ✅ Yes |

**Success Response (200 OK):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI...",
  "user": {
    "_id": "65f123456789abcdef000001",
    "email": "user@example.com"
  }
}
```

**Error Responses:**

```json
// 400 - Missing fields
{
  "errors": [
    { "msg": "Email is required" },
    { "msg": "Password is required" }
  ]
}

// 401 - Invalid credentials
{
  "message": "Invalid email or password"
}

// 429 - Too many login attempts
{
  "message": "Too many login attempts, please try again later"
}
```

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Test@1234"
  }'
```

---

### 📝 Notes Endpoints

#### Get All Notes (Protected)

```http
GET /api/notes
Authorization: Bearer <token>
```

**Success Response (200 OK):**
```json
[
  {
    "_id": "65f123456789abcdef000002",
    "title": "My First Note",
    "content": "This is the content of my note",
    "userId": "65f123456789abcdef000001",
    "createdAt": "2024-03-26T10:30:00.000Z",
    "updatedAt": "2024-03-26T10:30:00.000Z"
  },
  {
    "_id": "65f123456789abcdef000003",
    "title": "Project Ideas",
    "content": "Ideas for next project...",
    "userId": "65f123456789abcdef000001",
    "createdAt": "2024-03-27T14:20:00.000Z",
    "updatedAt": "2024-03-27T14:20:00.000Z"
  }
]
```

**Error Responses:**

```json
// 401 - Missing or invalid token
{
  "message": "No token provided. Access denied."
}
```

**Example (cURL):**
```bash
curl -X GET http://localhost:5000/api/notes \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

#### Create New Note (Protected)

```http
POST /api/notes
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Note Title",
  "content": "This is the note content"
}
```

**Request Parameters:**
| Field | Type | Length | Required | Validation |
|-------|------|--------|----------|-----------|
| `title` | string | 1-100 | ✅ Yes | Title cannot exceed 100 characters |
| `content` | string | 0-10000 | ❌ Optional | Content can be empty |

**Success Response (201 Created):**
```json
{
  "_id": "65f123456789abcdef000004",
  "title": "My Note Title",
  "content": "This is the note content",
  "userId": "65f123456789abcdef000001",
  "createdAt": "2024-03-28T09:15:00.000Z",
  "updatedAt": "2024-03-28T09:15:00.000Z"
}
```

**Error Responses:**

```json
// 400 - Validation error
{
  "errors": [
    { "msg": "Title is required" },
    { "msg": "Title cannot exceed 100 characters" }
  ]
}

// 401 - Unauthorized
{
  "message": "No token provided. Access denied."
}
```

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Shopping List",
    "content": "Milk, Eggs, Bread"
  }'
```

**Example (JavaScript):**
```javascript
const token = localStorage.getItem('token');

const newNote = await axios.post('http://localhost:5000/api/notes', {
  title: 'Shopping List',
  content: 'Milk, Eggs, Bread'
}, {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

console.log(newNote.data._id); // New note ID
```

---

#### Update Note (Protected)

```http
PUT /api/notes/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

**URL Parameters:**
| Parameter | Description | Example |
|-----------|-------------|---------|
| `id` | Note ID (MongoDB ObjectId) | `65f123456789abcdef000004` |

**Request Body:** Same as Create Note

**Success Response (200 OK):**
```json
{
  "_id": "65f123456789abcdef000004",
  "title": "Updated Title",
  "content": "Updated content",
  "userId": "65f123456789abcdef000001",
  "createdAt": "2024-03-28T09:15:00.000Z",
  "updatedAt": "2024-03-28T11:45:00.000Z"
}
```

**Error Responses:**

```json
// 400 - Validation error
{
  "errors": [
    { "msg": "Title cannot exceed 100 characters" }
  ]
}

// 401 - Unauthorized
{
  "message": "No token provided. Access denied."
}

// 403 - Forbidden (not owner)
{
  "message": "You can only edit your own notes"
}

// 404 - Note not found
{
  "message": "Note not found"
}
```

**Example (cURL):**
```bash
curl -X PUT http://localhost:5000/api/notes/65f123456789abcdef000004 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Shopping List",
    "content": "Updated list..."
  }'
```

---

#### Delete Note (Protected)

```http
DELETE /api/notes/:id
Authorization: Bearer <token>
```

**Success Response (200 OK):**
```json
{
  "message": "Note deleted successfully",
  "deletedNote": {
    "_id": "65f123456789abcdef000004",
    "title": "Updated Shopping List",
    "content": "Updated list..."
  }
}
```

**Error Responses:**

```json
// 401 - Unauthorized
{
  "message": "No token provided. Access denied."
}

// 403 - Forbidden
{
  "message": "You can only delete your own notes"
}

// 404 - Note not found
{
  "message": "Note not found"
}
```

**Example (cURL):**
```bash
curl -X DELETE http://localhost:5000/api/notes/65f123456789abcdef000004 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

#### Search Notes (Protected)

```http
GET /api/notes/search?query=shopping
Authorization: Bearer <token>
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `query` | string | ✅ Yes | Search term (searches title and content) |

**Success Response (200 OK):**
```json
[
  {
    "_id": "65f123456789abcdef000004",
    "title": "Shopping List",
    "content": "Milk, Eggs, Bread, Butter",
    "userId": "65f123456789abcdef000001",
    "createdAt": "2024-03-28T09:15:00.000Z",
    "updatedAt": "2024-03-28T11:45:00.000Z"
  }
]
```

**Example (cURL):**
```bash
curl "http://localhost:5000/api/notes/search?query=shopping" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🗄️ Database Models

### User Model

**Collection:** `users`

**Schema:**
```javascript
{
  _id: ObjectId,           // Unique MongoDB identifier
  email: String,           // User's email (must be unique)
  password: String,        // Hashed password (bcryptjs with 10 salt rounds)
  createdAt: Date,         // Account creation timestamp
  updatedAt: Date          // Last update timestamp
}
```

**Example Document:**
```json
{
  "_id": "65f123456789abcdef000001",
  "email": "john@example.com",
  "password": "$2b$10$abcdef1234567890...",
  "createdAt": "2024-03-26T10:30:00.000Z",
  "updatedAt": "2024-03-26T10:30:00.000Z"
}
```

**Indexes:**
- Unique index on `email` for fast lookups and duplicate prevention

---

### Note Model

**Collection:** `notes`

**Schema:**
```javascript
{
  _id: ObjectId,           // Unique MongoDB identifier
  title: String,           // Note title (max 100 chars)
  content: String,         // Note content (optional, max 10000 chars)
  userId: ObjectId,        // Reference to User (foreign key)
  createdAt: Date,         // Creation timestamp
  updatedAt: Date          // Last update timestamp
}
```

**Example Document:**
```json
{
  "_id": "65f123456789abcdef000002",
  "title": "Project Ideas",
  "content": "Build a task management app...",
  "userId": "65f123456789abcdef000001",
  "createdAt": "2024-03-27T14:20:00.000Z",
  "updatedAt": "2024-03-27T14:20:00.000Z"
}
```

**Indexes:**
- Index on `userId` for fast note retrieval by user

**Relationships:**
- Each note belongs to one user (one-to-many relationship)
- Notes are automatically filtered by `userId` to ensure user data isolation

---

## 🔐 Security & Middleware

### Authentication Flow (middleware/auth.js)

```
Client Request with JWT Token
    ↓
Extract Bearer token from Authorization header
    ↓
Verify token signature using JWT_SECRET
    ↓
Check token expiration
    ↓
Attach user data to request object
    ↓
Allow request to proceed to controller
    ↓
OR reject with 401 Unauthorized
```

**How to use:**
```javascript
const authMiddleware = require('./middleware/auth');
router.get('/notes', authMiddleware, noteController.getNotes);
```

---

### Rate Limiting (middleware/rateLimiter.js)

Prevents brute-force attacks by limiting login and signup attempts.

| Endpoint | Limit | Window | Response |
|----------|-------|--------|----------|
| `POST /api/auth/login` | 5 attempts | 15 minutes | 429 Too Many Requests |
| `POST /api/auth/signup` | 10 attempts | 1 hour | 429 Too Many Requests |

**Example Rate Limit Response (429):**
```json
{
  "message": "Too many login attempts, please try again later"
}
```

---

### Input Validation (middleware/validators.js)

Uses `express-validator` to sanitize and validate all user inputs.

**Validation Rules:**

#### Signup Validation
```javascript
// Email must be valid email format
POST /api/auth/signup
{
  "email": "invalid-email"  // ❌ Error: Invalid email
}

// Password must meet strength requirements
{
  "password": "weak"        // ❌ Error: Min 8 chars, needs uppercase, number, special char
}
```

**Password Requirements:**
- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one number (0-9)
- At least one special character (!@#$%^&*)

#### Valid Examples
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

---

### Password Storage (bcryptjs)

Passwords are hashed using bcryptjs with 10 salt rounds:
- Raw password never stored in database
- Login endpoint compares provided password with stored hash
- Hash cannot be reverse-engineered

**Example Hash:**
```
Raw Password: MyPassword123!
Hashed:       $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/TVG
```

---

### JWT Token Generation

**Token Payload:**
```json
{
  "userId": "65f123456789abcdef000001",
  "email": "john@example.com",
  "iat": 1711526400,        // Issued at
  "exp": 1712131200         // Expires at (7 days later)
}
```

**Token Lifetime:** 7 days (configurable via `JWT_EXPIRY` in `.env`)

**Token Usage:**
- Sent to frontend after successful login/signup
- Frontend stores in `localStorage`
- Axios interceptor automatically includes in all API requests
- Server verifies on each request

---

## 🎮 Controllers Overview

### authController.js

**Signup (POST /api/auth/signup)**
1. Validate email and password
2. Check if email already exists
3. Hash password with bcryptjs (10 salt rounds)
4. Create new User document in MongoDB
5. Generate 7-day JWT token
6. Return token and user data

**Login (POST /api/auth/login)**
1. Validate email and password provided
2. Find user by email
3. Compare provided password with hashed password in database
4. If match: generate JWT token and return
5. If no match: return 401 error

---

### noteController.js

**Get All Notes (GET /api/notes)**
1. Extract userId from JWT token
2. Query MongoDB for all notes where userId matches
3. Return sorted array (newest first)

**Create Note (POST /api/notes)**
1. Validate title and content
2. Extract userId from JWT token
3. Create new Note document with userId
4. Save to MongoDB
5. Return created note with 201 status

**Update Note (PUT /api/notes/:id)**
1. Extract noteId from URL and userId from JWT token
2. Verify user owns the note (check userId matches)
3. Validate title and content
4. Update note in MongoDB
5. Return updated note

**Delete Note (DELETE /api/notes/:id)**
1. Extract noteId from URL and userId from JWT token
2. Verify user owns the note
3. Delete note from MongoDB
4. Return success message

**Search Notes (GET /api/notes/search?query=...)**
1. Extract userId from JWT token
2. Query MongoDB for notes where userId matches AND (title OR content contains query)
3. Return matching notes (newest first)

---

## 🚀 Deployment

### Deploy to Vercel

Vercel is recommended for easy, zero-config deployment with automatic scaling.

#### Prerequisites
- Vercel account ([vercel.com](https://vercel.com))
- GitHub repository (link to Vercel)
- MongoDB Atlas account for production database

#### Deploy Backend

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to backend folder
cd notes-backend

# Deploy
vercel

# Follow prompts:
# 1. Link to your GitHub project
# 2. Set environment variables
# 3. Deploy
```

#### Environment Variables on Vercel

Set these in Vercel dashboard:

| Variable | Value |
|----------|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string (production) |
| `PORT` | Leave empty (Vercel sets automatically) |
| `NODE_ENV` | `production` |
| `JWT_SECRET` | Generate with: `openssl rand -base64 32` |
| `JWT_EXPIRY` | `7d` |

**Generate secure JWT_SECRET:**
```bash
openssl rand -base64 32
# Output: aBc1De2Fg3Hi4Jk5Lm6No7Pq8Rs9Tu0Vw/Xy+Z=
```

#### Production MongoDB Setup

1. Go to MongoDB Atlas
2. Create a new cluster for production
3. Create a new database user with strong password
4. Whitelist Vercel IP (or use 0.0.0.0/0 for simplicity)
5. Get connection string and add to Vercel environment variables

---

## ❌ Error Handling

### HTTP Status Codes

| Code | Meaning | Example Scenario |
|------|---------|------------------|
| `200` | OK | Successful GET, PUT request |
| `201` | Created | Successful note or user creation |
| `400` | Bad Request | Invalid input (wrong email format, missing fields) |
| `401` | Unauthorized | Missing or invalid JWT token |
| `403` | Forbidden | User trying to edit/delete another user's note |
| `404` | Not Found | Note doesn't exist or wrong endpoint |
| `429` | Too Many Requests | Rate limit exceeded |
| `500` | Server Error | Unexpected error on server |

### Error Response Format

All errors follow this format:

```json
{
  "message": "Description of the error",
  "errors": [
    { "msg": "Specific validation error 1" },
    { "msg": "Specific validation error 2" }
  ]
}
```

### Common Error Scenarios

**1. Missing JWT Token**
```json
{
  "message": "No token provided. Access denied."
}
```
Solution: Include `Authorization: Bearer <token>` header

**2. Invalid Token**
```json
{
  "message": "Token is not valid"
}
```
Solution: Use a valid, non-expired token. Re-login if expired.

**3. Email Already Exists**
```json
{
  "message": "Email already registered"
}
```
Solution: Use a different email or login with existing account

**4. Rate Limit Exceeded**
```json
{
  "message": "Too many login attempts, please try again later"
}
```
Solution: Wait 15 minutes before trying again (login) or 1 hour (signup)

**5. Note Not Found**
```json
{
  "message": "Note not found"
}
```
Solution: Verify note ID is correct and note hasn't been deleted

---

## 🐛 Troubleshooting

### MongoDB Connection Failed

**Error Message:**
```
MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**
1. ✅ Check `MONGODB_URI` in `.env` is correct
2. ✅ If using MongoDB Atlas:
   - Verify cluster is running
   - Whitelist your IP address in Network Access
   - Check username and password are correct
3. ✅ Internet connection is working
4. ✅ If local MongoDB: ensure `mongod` service is running

**Debug:**
```bash
# Test connection string
npm install mongodb
node -e "require('mongodb').MongoClient.connect('YOUR_CONNECTION_STRING')"
```

---

### Port Already in Use

**Error Message:**
```
Error: listen EADDRINUSE :::5000
```

**Solutions:**
1. ✅ Change `PORT` in `.env` to an available port (5001, 5002, etc.)
2. ✅ Kill process using the port:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # macOS/Linux
   lsof -ti:5000 | xargs kill -9
   ```

---

### JWT Token Expired

**Error Message:**
```
{
  "message": "Token is not valid"
}
```

**Solutions:**
1. ✅ Frontend: Call logout and redirect to login
2. ✅ User: Login again to get new token
3. ✅ Check token expiration in `.env` (`JWT_EXPIRY`)

**Debug:**
```javascript
// Decode token to see expiration
const jwt = require('jsonwebtoken');
const decoded = jwt.decode('YOUR_TOKEN');
console.log(decoded.exp); // Unix timestamp
console.log(new Date(decoded.exp * 1000)); // Readable format
```

---

### Invalid Email or Password

**Error Message:**
```json
{
  "message": "Invalid email or password"
}
```

**Solutions:**
1. ✅ Double-check email spelling
2. ✅ Caps Lock is OFF
3. ✅ Verify password is correct (case-sensitive!)
4. ✅ Reset password (if sign-up password doesn't meet requirements)

**Password Requirements:**
- Minimum 8 characters
- At least 1 uppercase letter, 1 lowercase, 1 number, 1 special character
- Example: `Test@1234` ✅

---

### CORS Error in Frontend

**Error in Browser Console:**
```
Access to XMLHttpRequest from origin 'http://localhost:5173' 
has been blocked by CORS policy
```

**Solutions:**
1. ✅ Verify `CORS_ORIGIN` environment variable is set correctly
2. ✅ Restart backend server after changing `.env`
3. ✅ Check backend is running in development mode (`NODE_ENV=development`)

**Debug:**
```javascript
// In backend server.js
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

---

### Validation Errors on Signup

**Error Message:**
```json
{
  "errors": [
    {
      "msg": "Password must contain uppercase, lowercase, number, and special character"
    }
  ]
}
```

**Valid Password Examples:** `Test@1234`, `MyPass!2024`, `Secure#Pwd99`

**Invalid Examples:** `test1234` (no uppercase/special), `TEST1234` (no lowercase)

---

### "You can only edit your own notes" Error

**Error:** 403 Forbidden when trying to update/delete a note

**Solutions:**
1. ✅ Verify note ID is correct
2. ✅ Ensure you're logged in with the correct account that created the note
3. ✅ Check browser console to see which user is logged in

---

## 📝 Testing the API

### Using cURL

```bash
# 1. Signup
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@1234"}' | jq -r '.token')

# 2. Create note
curl -X POST http://localhost:5000/api/notes \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Note","content":"Hello World"}'

# 3. Get all notes
curl -X GET http://localhost:5000/api/notes \
  -H "Authorization: Bearer $TOKEN"
```

### Using Postman

1. Open [Postman](https://postman.com)
2. Create new collection "Notes API"
3. Add requests:
   - `POST` `/api/auth/signup`
   - `POST` `/api/auth/login`
   - `GET` `/api/notes` (with Bearer token)
   - `POST` `/api/notes` (with Bearer token)
   - etc.
4. Set `Authorization` header to `Bearer <token>` for protected routes

### Using JavaScript/Axios

```javascript
const axios = require('axios');

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Signup
const signup = await API.post('/auth/signup', {
  email: 'test@example.com',
  password: 'Test@1234'
});

const token = signup.data.token;

// Set token for all future requests
API.defaults.headers.common['Authorization'] = `Bearer ${token}`;

// Create note
const note = await API.post('/notes', {
  title: 'My Note',
  content: 'Hello'
});

console.log(note.data);
```

---

## 📚 Additional Resources

- [Express.js Docs](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT.io - Understand JWTs](https://jwt.io/)
- [MongoDB Atlas Setup Guide](https://docs.atlas.mongodb.com/)
- [Vercel Deployment Guide](https://vercel.com/docs/deployments/overview)
- [bcryptjs Password Hashing](https://github.com/dcodeIO/bcrypt.js)

---

## 📄 Related Files

- [Root Project README](../README.md) — Full-stack project overview
- [Frontend README](../notes-frontend/README.md) — React frontend documentation
- [.env Configuration](../.env) — Environment variables reference
- [server.js](./server.js) — Express server entry point
- [API_USAGE.md](./API_USAGE.md) — Additional API examples

---

**Last Updated:** April 2026 | **Maintained by:** Notes App Team