// Business logic for handling notes

const Note = require('../models/Note');

// Get all notes for the logged-in user only
const getAllNotes = async (req, res) => {
  try {
    const userId = req.user.userId; // From auth middleware
    const notes = await Note.find({ userId });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching notes', error: error.message });
  }
};

// Create a note and associate it with the logged-in user
const createNote = async (req, res) => {
  try {
    console.log('Creating note for user:', req.user.userId);
    
    const { title, content } = req.body;
    const userId = req.user.userId; // From auth middleware
    
    // Input validation
    if (!title || !title.trim()) {
      return res.status(400).json({ 
        error: 'Note title is required',
        success: false 
      });
    }

    if (!content || !content.trim()) {
      return res.status(400).json({ 
        error: 'Note content is required',
        success: false 
      });
    }

    if (title.length > 100) {
      return res.status(400).json({ 
        error: 'Title must be less than 100 characters',
        success: false 
      });
    }

    // Create note object
    const newNote = new Note({
      title: title.trim(),
      content: content.trim(),
      userId: userId,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // Save to database
    await newNote.save();
    
    console.log('Note created successfully:', newNote._id);

    res.status(201).json({ 
      success: true,
      message: 'Note created successfully',
      note: {
        _id: newNote._id,
        title: newNote.title,
        content: newNote.content,
        createdAt: newNote.createdAt
      }
    });

  } catch (error) {
    console.error('Error creating note:', error);
    res.status(500).json({ 
      error: 'Failed to create note',
      details: error.message,
      success: false
    });
  }
};

// Update a note (only if it belongs to the logged-in user)
const updateNote = async (req, res) => {
  try {
    console.log('Updating note for user:', req.user.userId);
    
    const { id } = req.params;
    const { title, content } = req.body;
    const userId = req.user.userId;
    
    // Input validation
    if (!title || !title.trim()) {
      return res.status(400).json({ 
        error: 'Note title is required',
        success: false 
      });
    }

    if (!content || !content.trim()) {
      return res.status(400).json({ 
        error: 'Note content is required',
        success: false 
      });
    }

    if (title.length > 100) {
      return res.status(400).json({ 
        error: 'Title must be less than 100 characters',
        success: false 
      });
    }
    
    // Find note by ID
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ 
        error: 'Note not found',
        success: false 
      });
    }

    // Verify ownership (authorization check)
    if (note.userId.toString() !== userId) {
      return res.status(403).json({ 
        error: 'Not authorized to update this note',
        success: false 
      });
    }

    // Update note
    note.title = title.trim();
    note.content = content.trim();
    note.updatedAt = new Date();
    
    await note.save();
    
    console.log('Note updated successfully:', note._id);

    res.json({ 
      success: true,
      message: 'Note updated successfully',
      note: {
        _id: note._id,
        title: note.title,
        content: note.content,
        updatedAt: note.updatedAt
      }
    });
  } catch (error) {
    console.error('Error updating note:', error);
    res.status(500).json({ 
      error: 'Failed to update note',
      details: error.message,
      success: false
    });
  }
};

// Delete a note (only if it belongs to the logged-in user)
const deleteNote = async (req, res) => {
  try {
    console.log('Deleting note for user:', req.user.userId);
    
    const { id } = req.params;
    const userId = req.user.userId;
    
    // Validate note ID format
    if (!id || id.length !== 24) {
      return res.status(400).json({ 
        error: 'Invalid note ID format',
        success: false 
      });
    }
    
    // Find note by ID
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ 
        error: 'Note not found',
        success: false 
      });
    }

    // Verify ownership (authorization check)
    if (note.userId.toString() !== userId) {
      return res.status(403).json({ 
        error: 'Not authorized to delete this note',
        success: false 
      });
    }

    // Delete the note
    const deletedNote = await Note.findByIdAndDelete(id);
    
    console.log('Note deleted successfully:', id);

    res.json({ 
      success: true,
      message: 'Note deleted successfully',
      note: {
        _id: deletedNote._id,
        title: deletedNote.title
      }
    });
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({ 
      error: 'Failed to delete note',
      details: error.message,
      success: false
    });
  }
};

// Search notes by title or content
const searchNotes = async (req, res) => {
  try {
    const { query } = req.query;
    const userId = req.user.userId;

    // Validate query parameter
    if (!query || query.trim().length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: "Search query is required" 
      });
    }

    // Create regex pattern for case-insensitive search
    const searchPattern = new RegExp(query.trim(), 'i');

    // Find notes matching query in title or content
    const notes = await Note.find({
      userId,
      $or: [
        { title: searchPattern },
        { content: searchPattern }
      ]
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: notes.length,
      notes
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to search notes" 
    });
  }
};

module.exports = {
  createNote,
  getAllNotes,
  updateNote,
  deleteNote,
  searchNotes
};