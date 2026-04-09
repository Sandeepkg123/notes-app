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
    const { id } = req.params;
    const { title, content } = req.body;
    const userId = req.user.userId;
    
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Check if note belongs to the user
    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to update this note' });
    }

    note.title = title;
    note.content = content;
    note.updatedAt = Date.now();
    await note.save();
    res.json({ message: 'Note updated', id });
  } catch (error) {
    res.status(500).json({ message: 'Error updating note', error: error.message });
  }
};

// Delete a note (only if it belongs to the logged-in user)
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Check if note belongs to the user
    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this note' });
    }

    await Note.findByIdAndDelete(id);
    res.json({ message: 'Note deleted', id });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting note', error: error.message });
  }
};

module.exports = { getAllNotes, createNote, updateNote, deleteNote };
