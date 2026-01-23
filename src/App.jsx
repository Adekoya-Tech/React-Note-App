import Main from "./components/Main";
import SideBar from "./components/SideBar";
import "./App.css";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";




export const App = () => {

  const [notes, setNotes] = useState(JSON.parse(localStorage.notes));
  const [activeNote, setActiveNote] = useState(false);
  useEffect(()=>{
    localStorage.setItem("notes", JSON.stringify(notes))
  },[notes])

  const onAddNote = () => {
    const newNote = {
      id: uuidv4(),
      title: "Untitle Note",
      content: "",
      lastModified: Date.now(),
    };
    setNotes([...notes, newNote]);
  setActiveNote(newNote.id);
  };
  const onUpdateNote = (updateNote) => {
    const updateNotesArray = notes.map((note) => {
      if (note.id === activeNote) {
        return updateNote;
      }
      return note;
    });
    setNotes(updateNotesArray);
  };
  const onDeleteNote = (idToDelete) => {
    setNotes(notes.filter((note) => note.id !== idToDelete));
  };
  const getActiveNote = () => {
    return notes.find((note) => note.id === activeNote);
  };
  return (
    <div className="App">
      <SideBar
        notes={notes}
        onAddNote={onAddNote}
        onDeleteNote={onDeleteNote}
        activeNote={activeNote}
        setActiveNote={setActiveNote}
      />
      <Main activeNote={getActiveNote()} onUpdateNote={onUpdateNote} />
    </div>
  );
};
export default App;
