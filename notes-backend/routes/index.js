const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const authRouter = require('./auth');
const auth = require('../middleware/auth');

// Auth routes (no middleware needed for signup/login)
router.use('/auth', authRouter);

// Note routes (all require authentication)
router.get('/notes', auth, noteController.getAllNotes);
router.post('/notes', auth, noteController.createNote);
router.put('/notes/:id', auth, noteController.updateNote);
router.delete('/notes/:id', auth, noteController.deleteNote);

module.exports = router;
