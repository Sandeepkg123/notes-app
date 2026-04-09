# Authentication Flow - API Usage Guide

## 1. SIGNUP (Create new user account)

**Endpoint:** `POST /api/auth/signup`

**Request Body:**
```json
{
  "email": "john@gmail.com",
  "password": "mySecret123"
}
```

**Response (Success):**
```json
{
  "message": "User registered successfully",
  "userId": "507f1f77bcf86cd799439011"
}
```

**Response (Error - Email exists):**
```json
{
  "message": "Email already registered"
}
```

---

## 2. LOGIN (Get authentication token)

**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@gmail.com",
  "password": "mySecret123"
}
```

**Response (Success):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "507f1f77bcf86cd799439011",
  "email": "john@gmail.com"
}
```

**Response (Error - Wrong credentials):**
```json
{
  "message": "Invalid credentials"
}
```

---

## 3. GET ALL NOTES (For logged-in user)

**Endpoint:** `GET /api/notes`hiuytgf

**Headers Required:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
[
  {
    "_id": "607f1f77bcf86cd799439012",
    "title": "Grocery List",
    "content": "Milk, Eggs, Bread",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2026-03-26T10:30:00Z",
    "updatedAt": "2026-03-26T10:30:00Z"
  },
  {
    "_id": "607f1f77bcf86cd799439013",
    "title": "Todo",
    "content": "Complete homework",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2026-03-26T11:00:00Z",
    "updatedAt": "2026-03-26T11:00:00Z"
  }
]
```

---

## 4. CREATE NOTE

**Endpoint:** `POST /api/notes`

**Headers Required:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Note",
  "content": "This is my new note"
}
```

**Response:**
```json
{
  "message": "Note created",
  "data": {
    "_id": "607f1f77bcf86cd799439014",
    "title": "New Note",
    "content": "This is my new note",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2026-03-26T12:00:00Z",
    "updatedAt": "2026-03-26T12:00:00Z"
  }
}
```

---

## 5. UPDATE NOTE

**Endpoint:** `PUT /api/notes/:id`

**Headers Required:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated Note Title",
  "content": "Updated content"
}
```

**Response:**
```json
{
  "message": "Note updated",
  "id": "607f1f77bcf86cd799439014"
}
```

---

## 6. DELETE NOTE

**Endpoint:** `DELETE /api/notes/:id`

**Headers Required:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
{
  "message": "Note deleted",
  "id": "607f1f77bcf86cd799439014"
}
```

---

## Key Points to Remember

1. **After signup**, you get a userId but NOT a token. You must **login** to get a token.
2. **After login**, save the token in `localStorage` (frontend).
3. **Every note request** needs the token in the `Authorization` header as: `Bearer [token]`
4. **Without token**, you get `401 Unauthorized` error.
5. **If you try to access someone else's note**, you get `403 Forbidden` error.
6. **Token expires in 7 days** - After that, user must login again.

---

## Testing with Postman / Thunder Client

1. **Signup:**
   - Method: POST
   - URL: http://localhost:5000/api/auth/signup
   - Body (raw JSON): `{ "email": "john@gmail.com", "password": "pass123" }`

2. **Login:**
   - Method: POST
   - URL: http://localhost:5000/api/auth/login
   - Body (raw JSON): `{ "email": "john@gmail.com", "password": "pass123" }`
   - Copy the token from response

3. **Get Notes:**
   - Method: GET
   - URL: http://localhost:5000/api/notes
   - Headers: `Authorization: Bearer [paste_token_here]`

