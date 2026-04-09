import React, { useState } from 'react';
import Header from '../components/Common/Header';
import NotesList from '../components/Notes/NotesList';
import CreateNote from '../components/Notes/CreateNote';
import EditNote from '../components/Notes/EditNote';
import { NotesContext } from '../context/NotesContext';

const DashboardPage = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const { deleteNote } = React.useContext(NotesContext);

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowCreateForm(false);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowCreateForm(false);
  };

  const handleUpdateNote = () => {
    setEditingNote(null);
    setShowCreateForm(false);
  };

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await deleteNote(id);
      } catch (error) {
        alert('Failed to delete note: ' + error.message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!editingNote && (
          <div className="mb-6">
            {!showCreateForm ? (
              <button
                onClick={() => setShowCreateForm(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium"
              >
                + New Note
              </button>
            ) : (
              <CreateNote
                onNoteCreated={handleCreateNote}
                onCancel={() => setShowCreateForm(false)}
              />
            )}
          </div>
        )}

        {editingNote && (
          <EditNote
            note={editingNote}
            onNoteUpdated={handleUpdateNote}
            onCancel={() => setEditingNote(null)}
          />
        )}

        {!showCreateForm && !editingNote && (
          <NotesList
            onEdit={handleEditNote}
            onDelete={handleDeleteNote}
          />
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
