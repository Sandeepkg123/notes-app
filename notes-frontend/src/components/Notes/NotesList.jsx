import React, { useContext } from 'react';
import NoteCard from './NoteCard';
import { NotesContext } from '../../context/NotesContext';

const NotesList = ({ onEdit, onDelete }) => {
  const { notes, loading, error } = useContext(NotesContext);

  if (loading) {
    return <div className="text-center py-8">Loading notes...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>;
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No notes yet. Create your first note!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default NotesList;
