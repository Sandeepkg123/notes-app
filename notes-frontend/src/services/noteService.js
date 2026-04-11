import api from './api';

const noteService = {
  /**
   * Create a new note
   * @param {String} title - Note title
   * @param {String} content - Note content
   * @returns {Promise} - { success, note }
   */
  createNote: async (title, content) => {
    try {
      console.log('Creating note via API');
      
      const response = await api.post('/notes', { title, content });
      
      console.log('Note created successfully:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('Failed to create note:', error);
      
      const errorMessage = 
        error.response?.data?.error || 
        error.response?.data?.message ||
        error.message ||
        'Failed to create note. Please try again.';
      
      throw new Error(errorMessage);
    }
  },

  /**
   * Get all notes for current user
   * @returns {Promise} - Array of notes
   */
  getAllNotes: async () => {
    try {
      console.log('Fetching all notes');
      
      const response = await api.get('/notes');
      return response.data;
      
    } catch (error) {
      console.error('Failed to fetch notes:', error);
      throw new Error('Failed to fetch notes. Please try again.');
    }
  },

  /**
   * Get single note by ID
   * @param {String} noteId - Note ID
   * @returns {Promise} - Note object
   */
  getNoteById: async (noteId) => {
    try {
      const response = await api.get(`/notes/${noteId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch note details');
    }
  },

  /**
   * Update existing note
   * @param {String} id - Note ID
   * @param {String} title - Updated title
   * @param {String} content - Updated content
   * @returns {Promise} - Updated note
   */
  updateNote: async (id, title, content) => {
    try {
      console.log('Updating note:', id);
      
      const response = await api.put(`/notes/${id}`, { title, content });
      
      console.log('Note updated successfully:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('Failed to update note:', error);
      
      const errorMessage = 
        error.response?.data?.error || 
        error.response?.data?.message ||
        error.message ||
        'Failed to update note. Please try again.';
      
      throw new Error(errorMessage);
    }
  },

  /**
   * Delete a note
   * @param {String} id - Note ID
   * @returns {Promise} - Success response
   */
  deleteNote: async (id) => {
    try {
      console.log('Deleting note:', id);
      
      const response = await api.delete(`/notes/${id}`);
      
      console.log('Note deleted successfully:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('Failed to delete note:', error);
      
      const errorMessage = 
        error.response?.data?.error || 
        error.response?.data?.message ||
        error.message ||
        'Failed to delete note. Please try again.';
      
      throw new Error(errorMessage);
    }
  },

  /**
   * Search notes by keyword
   * @param {String} query - Search query
   * @returns {Promise} - Array of matching notes
   */
  searchNotes: async (query) => {
    try {
      console.log('Searching notes:', query);
      
      const response = await api.get('/notes/search', {
        params: { q: query }
      });
      
      return response.data;
      
    } catch (error) {
      console.error('Failed to search notes:', error);
      throw new Error('Failed to search notes. Please try again.');
    }
  }
};

export default {
  createNote,
  getAllNotes,
  updateNote,
  deleteNote,
  searchNotes
};
