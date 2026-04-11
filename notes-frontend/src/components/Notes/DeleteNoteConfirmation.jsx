import React, { useState } from 'react';
import noteService from '../../services/noteService';

const DeleteNoteConfirmation = ({ noteId, noteTitle, onNoteDeleted, onCancel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConfirmDelete = async () => {
    setError('');
    setIsLoading(true);

    try {
      console.log('Confirming delete for note:', noteId);
      
      await noteService.deleteNote(noteId);
      
      console.log('Note deletion confirmed');
      
      // Notify parent component
      if (onNoteDeleted) {
        onNoteDeleted(noteId);
      }
      
    } catch (err) {
      console.error('Error deleting note:', err);
      setError(err.message || 'Failed to delete note. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Delete Note</h2>
        
        <p className="text-gray-700 mb-4">
          Are you sure you want to delete this note?
        </p>
        
        <div className="bg-gray-100 p-3 rounded mb-4">
          <p className="text-sm font-medium text-gray-600">Title:</p>
          <p className="text-gray-900 font-semibold truncate">{noteTitle}</p>
        </div>

        {error && (
          <div className="mb-4 rounded-md bg-red-50 p-4">
            <p className="text-sm font-medium text-red-700">⚠️ {error}</p>
          </div>
        )}

        <p className="text-sm text-red-600 mb-6 font-medium">
          ⚠️ This action cannot be undone. The note will be permanently deleted.
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleConfirmDelete}
            disabled={isLoading}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded-md disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteNoteConfirmation;