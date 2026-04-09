import React from 'react';

const NoteCard = ({ note, onEdit, onDelete }) => {
  const createdDate = new Date(note.createdAt).toLocaleDateString();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-bold text-gray-900 mb-2">{note.title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{note.content}</p>
      <p className="text-sm text-gray-500 mb-4">Created: {createdDate}</p>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(note)}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded text-sm font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note._id)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
