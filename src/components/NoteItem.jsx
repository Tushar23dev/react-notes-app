import { useState } from "react";

function NoteItem({ note, deleNote, editNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(note.text);

  function handleEdit() {
    editNote(note.id, newText);
    setIsEditing(false);
  }

  return (
    <div className="note">
      {isEditing ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
        </>
      ) : (
        <>
          <p>{note.text}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>

          <button onClick={() => deleNote(note.id)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default  NoteItem
