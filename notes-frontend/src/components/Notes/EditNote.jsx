import React, { useState, useEffect } from 'react';
import noteService from '../../services/noteService';

const EditNote = ({ noteId, initialNote, onNoteUpdated, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Load initial note data when component mounts
  useEffect(() => {
    if (initialNote) {
      console.log('Loading note data:', initialNote);
      setTitle(initialNote.title || '');
      setContent(initialNote.content || '');
    }
  }, [initialNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!title.trim()) {
      setError('Please enter a note title');
      return;
    }

    if (!content.trim()) {
      setError('Please enter note content');
      return;
    }

    if (title.length > 100) {
      setError('Title must be less than 100 characters');
      return;
    }

    setIsLoading(true);

    try {
      console.log('Updating note:', noteId);
      
      await noteService.updateNote(noteId, title.trim(), content.trim());
      
      setSuccess('Note updated successfully!');
      
      // Notify parent component
      if (onNoteUpdated) {
        onNoteUpdated({
          _id: noteId,
          title: title.trim(),
          content: content.trim()
        });
      }
      
      // Close after 2 seconds
      setTimeout(() => onCancel?.(), 2000);
      
    } catch (err) {
      console.error('Error updating note:', err);
      setError(err.message || 'Failed to update note. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Edit Note</h2>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-4">
          <p className="text-sm font-medium text-red-700">⚠️ {error}</p>
        </div>
      )}

      {success && (
        <div className="mb-4 rounded-md bg-green-50 p-4">
          <p className="text-sm font-medium text-green-700">✅ {success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-2">
            Title <span className="text-xs text-gray-500">({title.length}/100)</span>
          </label>
          <input
            id="edit-title"
            type="text"
            placeholder="Edit note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength="100"
            required
            disabled={isLoading}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="edit-content" className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            id="edit-content"
            placeholder="Edit note content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows="6"
            disabled={isLoading}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Saving Changes...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded-md disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditNote;
