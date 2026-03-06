import { useState } from "react";

function NoteForm({ addNote }) {
  const [text, setText] = useState("");

  function handleSumbmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    addNote(text);
    setText("");
  }

  return (
    <form onSubmit={handleSumbmit}>
      <input
        type="text"
        placeholder="Write a note"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default NoteForm;