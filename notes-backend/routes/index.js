const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const authRouter = require('./auth');
const auth = require('../middleware/auth');

// ===== AUTH ROUTES =====
// No authentication middleware needed for login/signup
router.use('/auth', authRouter);

// ===== NOTES ROUTES =====
// All note routes require JWT authentication

// GET /api/notes - Get all notes for authenticated user
router.get('/notes', auth, noteController.getAllNotes);

// POST /api/notes - Create new note (requires auth)
// Body: { title, content }
// Response: { success, message, note }
router.post('/notes', auth, noteController.createNote);

// PUT /api/notes/:id - Update existing note (requires auth + ownership)
// Body: { title, content }
// Response: { success, message, note }
// Status Codes: 200 OK, 400 Bad Request, 403 Forbidden, 404 Not Found
router.put('/notes/:id', auth, noteController.updateNote);

// DELETE /api/notes/:id - Delete note (requires auth + ownership)
// Params: id (MongoDB ObjectId)
// Response: { success, message, note }
// Status Codes: 200 OK, 400 Bad Request, 403 Forbidden, 404 Not Found
// Note: Permanently removes note from database
router.delete('/notes/:id', auth, noteController.deleteNote);

/**
 * GET /notes/search?query=<searchQuery>
 * Search notes by title or content
 * Requires: JWT authentication
 * Query Parameters:
 *   - query (string, required): Search term
 * Response:
 *   - 200: { success: true, count: number, notes: [...] }
 *   - 400: Invalid query parameter
 *   - 401: Unauthorized (missing/invalid token)
 *   - 500: Server error
 */
router.get('/search', auth, noteController.searchNotes);

module.exports = router;
