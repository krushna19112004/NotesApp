import React, { useState } from "react";

const Card = ({ note, deleteNote, editNote }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);

  return (
    <div className="bg-white bg-opacity-80 backdrop-blur-md p-5 rounded-2xl border border-blue-200 shadow-lg transition hover:shadow-2xl">
      {isEditing ? (
        <div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-blue-300 p-2 rounded w-full outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-blue-300 p-2 rounded w-full mt-2 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-bold text-blue-800">{note.title}</h2>
          <p className="text-gray-700 mt-2">{note.description}</p>
        </div>
      )}

      <div>
        {isEditing ? (
          <div className="flex justify-end mt-4 gap-4">
            <button
              onClick={() => {
                editNote(note.noteId, title, description);
                setIsEditing(false);
              }}
              className="text-white bg-blue-600 hover:bg-blue-700 rounded-lg text-sm px-4 py-2.5 shadow"
            >
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="text-white bg-red-500 hover:bg-red-600 rounded-lg text-sm px-4 py-2.5 shadow"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex justify-end mt-4 gap-4">
            <button
              onClick={() => setIsEditing(true)}
              className="text-white bg-green-500 hover:bg-green-600 rounded-lg text-sm px-4 py-2.5 shadow"
            >
              Edit
            </button>

            <button
              onClick={() => deleteNote(note.noteId)}
              className="text-white bg-red-500 hover:bg-red-600 rounded-lg text-sm px-4 py-2.5 shadow"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
