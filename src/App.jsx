import { useState, useEffect, use } from "react";
// import NoteForm from "./components/NoteForm";
// import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote() {
    if (input.trim() === "") return;

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, text: input } : note,
        ),
      );
      setEditId(null);
    } else {
      setNotes([...notes, { id: Date.now(), text: input }]);
    }

    setInput("");
  }
  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  function editNote(note) {
    setInput(note.text);
    setEditId(note.id);
  }

  return (
    <div className="container">
      <h1 className="title">Notes App</h1>

      <p style={{ color: "white" }}>Total Notes: {notes.length}</p>

      <div className="input-section">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write your note..."
        />

        <button onClick={addNote}>{editId ? "Update" : "Add"}</button>
      </div>
      <div className="input-section">
        <input
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <p style={{ color: "white", textAlign: "center" }}>
            No notes yet. Add some.
          </p>
        ) : (
          notes
            .filter((note) =>
              note.text.toLowerCase().includes(search.toLowerCase()),
            )
            .map((note) => (
              <div key={note.id} className="note">
                <p className="para">{note.text}</p>

                <div>
                  <button onClick={() => editNote(note)} className="edit">
              
                  </button>

                  <button
                    onClick={() => deleteNote(note.id)}
                    className="delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
export default App;
