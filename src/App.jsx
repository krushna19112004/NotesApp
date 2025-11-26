import React, { useState } from "react";
import "./App.css";
import AddNotes from "./components/AddNotes";
import AllNotes from "./components/AllNotes";

function App() {
  const [notes, setNotes] = useState([]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-6">
      <div className="max-w-6xl mx-auto">
        <AddNotes setNotes={setNotes} notes={notes} />

        <hr className="my-8 border-gray-300" />

        {notes.length === 0 && (
          <p className="text-center text-gray-600 text-lg font-medium">
            No notes yet — start adding some!
          </p>
        )}

        <AllNotes notes={notes} setNotes={setNotes} />
      </div>
    </div>
  );
}

export default App;
