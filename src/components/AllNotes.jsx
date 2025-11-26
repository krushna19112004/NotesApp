import React from "react";
import Card from "./Card";

const AllNotes = ({ notes, setNotes }) => {
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.noteId !== id));
  };

  const editNote = (id, title, description) => {
    setNotes(
      notes.map((note) =>
        note.noteId === id ? { ...note, title, description } : note
      )
    );
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-6 text-purple-700 text-center">
        Your Notes
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {notes.map((note) => (
          <Card
            key={note.noteId}
            note={note}
            deleteNote={deleteNote}
            editNote={editNote}
          />
        ))}
      </div>
    </div>
  );
};

export default AllNotes;
