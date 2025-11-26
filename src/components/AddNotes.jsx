import React, { useState } from "react";

const AddNotes = ({ setNotes, notes }) => {
  const [title, setTitle] = useState("");
  const [description, setdescription] = useState("");

  const handleAddNotes = () => {
    const Note = {
      noteId: Date.now(),
      title,
      description,
    };

    setNotes([...notes, Note]);
    setTitle("");
    setdescription("");
  };

  return (
    <div className="flex justify-center">
      <div className="w-96 bg-white bg-opacity-70 backdrop-blur-md border border-purple-200 shadow-xl rounded-2xl p-8">
        <h2 className="text-xl font-semibold text-purple-700 mb-4">
          Create New Note
        </h2>

        <input
          type="text"
          value={title}
          placeholder="Note Title..."
          className="border border-purple-300 rounded-lg p-2 w-full outline-none focus:ring-2 focus:ring-purple-400"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          value={description}
          placeholder="Note Description..."
          className="border border-purple-300 rounded-lg p-2 w-full mt-3 h-24 outline-none focus:ring-2 focus:ring-purple-400"
          onChange={(e) => setdescription(e.target.value)}
        />

        <button
          onClick={handleAddNotes}
          className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg shadow-md transition"
        >
          Save Note
        </button>
      </div>
    </div>
  );
};

export default AddNotes;
