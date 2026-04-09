# Notes Backend API 📝

A simple and elegant Notes API built with Express.js and MongoDB. Create, read, update, and delete notes with ease.

## Features ✨

- ✅ Create new notes
- ✅ Retrieve all notes
- ✅ Update existing notes
- ✅ Delete notes
- ✅ MongoDB integration with Mongoose
- ✅ Environment variable configuration
- ✅ Auto-reload with Nodemon (development)
- ✅ CORS support

## Tech Stack 🛠️

- **Runtime:** Node.js
- **Framework:** Express.js (v5.2.1)
- **Database:** MongoDB
- **ODM:** Mongoose (v9.3.2)
- **Dev Tool:** Nodemon (v3.1.14)
- **CORS:** Express CORS (v2.8.6)
- **Environment:** dotenv (v17.3.1)

## Prerequisites 📋

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB (local or Atlas account)

## Installation 🚀

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/notes-backend.git
cd notes-backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
Create a `.env` file in the root directory and add:
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database-name
NODE_ENV=development
```

Replace with your actual MongoDB connection string.

4. **Start the server:**
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints 📚

### Base URL
```
http://localhost:5000/api
```

### Get All Notes
```bash
GET /api/notes
```

**Response:**
```json
[
  {
    "_id": "65f123456789abcdef000001",
    "title": "My First Note",
    "content": "This is a test note",
    "createdAt": "2024-03-26T10:30:00.000Z",
    "updatedAt": "2024-03-26T10:30:00.000Z"
  }
]
```

---

### Create a Note
```bash
POST /api/notes
Content-Type: application/json

{
  "title": "My Note Title",
  "content": "This is the note content"
}
```

**Response:**
```json
{
  "message": "Note created",
  "data": {
    "title": "My Note Title",
    "content": "This is the note content"
  }
}
```

---

### Update a Note
```bash
PUT /api/notes/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

**Response:**
```json
{
  "message": "Note updated",
  "id": "65f123456789abcdef000001"
}
```

---

### Delete a Note
```bash
DELETE /api/notes/:id
```

**Response:**
```json
{
  "message": "Note deleted",
  "id": "65f123456789abcdef000001"
}
```

## Project Structure 📁

```
notes-backend/
├── controllers/
│   └── noteController.js    # Business logic for notes
├── models/
│   └── Note.js              # MongoDB Mongoose schema
├── routes/
│   └── index.js             # API route definitions
├── server.js                # Express server setup
├── package.json             # Dependencies and scripts
├── .env                     # Environment variables (not committed)
├── .gitignore              # Files to ignore in git
└── README.md               # This file
```

## Available Scripts 📜

### Development Mode (with auto-reload)
```bash
npm run dev
```
Uses Nodemon to automatically restart server on file changes.

### Test
```bash
npm test
```

## Testing with Postman 🧪

1. **Open Postman** or use curl
2. **Create a note:**
   - Method: POST
   - URL: `http://localhost:5000/api/notes`
   - Body (JSON): `{"title": "Test", "content": "Testing API"}`

3. **Get all notes:**
   - Method: GET
   - URL: `http://localhost:5000/api/notes`

4. **Update a note:**
   - Method: PUT
   - URL: `http://localhost:5000/api/notes/{noteId}`
   - Body (JSON): `{"title": "Updated", "content": "New content"}`

5. **Delete a note:**
   - Method: DELETE
   - URL: `http://localhost:5000/api/notes/{noteId}`

## Environment Variables 🔐

Create a `.env` file with:

```
# Server configuration
PORT=5000

# Database connection (MongoDB Atlas or Local)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/notes-database

# Environment
NODE_ENV=development
```

**Note:** Never commit `.env` to version control!

## Requirements 📦

All dependencies are listed in `package.json`:
- express: ^5.2.1
- mongoose: ^9.3.2
- dotenv: ^17.3.1
- cors: ^2.8.6
- nodemon: ^3.1.14 (dev only)

## Future Enhancements 🎯

- [ ] Add authentication (JWT)
- [ ] Add search functionality
- [ ] Add tags/categories for notes
- [ ] Add note sharing feature
- [ ] Add API documentation with Swagger
- [ ] Add unit tests
- [ ] Add rate limiting

## Troubleshooting 🔧

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network access in MongoDB Atlas

### Port Already in Use
- Change PORT in .env
- Or kill the process using the port

### Nodemon not restarting
- Install nodemon globally: `npm install -g nodemon`
- Or use: `npm run dev`

## License 📄

This project is licensed under the ISC License.

## Author ✍️

- **Sandeep KG**
- GitHub: [@sandeep-kg](https://github.com/sandeep-kg)

## Support 💬

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy Note Taking!** 🎉