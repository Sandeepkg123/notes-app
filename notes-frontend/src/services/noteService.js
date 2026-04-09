import api from './api';

const noteService = {
  // Get all notes
  getAllNotes: async () => {
    try {
      const response = await api.get('/notes');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new note
  createNote: async (title, content) => {
    try {
      const response = await api.post('/notes', { title, content });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update note
  updateNote: async (id, title, content) => {
    try {
      const response = await api.put(`/notes/${id}`, { title, content });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete note
  deleteNote: async (id) => {
    try {
      const response = await api.delete(`/notes/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default noteService;
