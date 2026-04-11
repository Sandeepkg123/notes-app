import React, { createContext, useState, useEffect, useContext } from 'react';
import noteService from '../services/noteService';
import { AuthContext } from './AuthContext';

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const { isLoggedIn } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all notes when user logs in
  useEffect(() => {
    if (isLoggedIn) {
      fetchNotes();
    } else {
      setNotes([]);
    }
  }, [isLoggedIn]);

  // Fetch all notes
  const fetchNotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await noteService.getAllNotes();
      setNotes(response);
    } catch (err) {
      const errorMsg = err.message || 'Failed to fetch notes';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Create note
  const createNote = async (title, content) => {
    setError(null);
    try {
      const response = await noteService.createNote(title, content);
      // Add new note to state
      if (response.note) {
        setNotes([...notes, response.note]);
      }
      return response;
    } catch (err) {
      const errorMsg = err.message || 'Failed to create note';
      setError(errorMsg);
      throw err;
    }
  };

  // Update note
  const updateNote = async (id, title, content) => {
    setError(null);
    try {
      const response = await noteService.updateNote(id, title, content);
      // Update note in state
      setNotes(
        notes.map((note) => (note._id === id ? { ...note, title, content } : note))
      );
      return response;
    } catch (err) {
      const errorMsg = err.message || 'Failed to update note';
      setError(errorMsg);
      throw err;
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    setError(null);
    try {
      const response = await noteService.deleteNote(id);
      // Remove note from state
      setNotes(notes.filter((note) => note._id !== id));
      return response;
    } catch (err) {
      const errorMsg = err.message || 'Failed to delete note';
      setError(errorMsg);
      throw err;
    }
  };

  const value = {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
  };

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
};
