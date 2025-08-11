import { createContext, useState, useContext } from "react";

export const NoteContext = createContext();

export function NoteProvider({ children }) {
  const [notes, setNotes] = useState([]);

  return (
    <NoteContext.Provider value={{ notes, setNotes }}>
      {children}
    </NoteContext.Provider>
  );
}

export function useNote() {
  const context = useContext(NoteContext);

  if (!context) {
    throw new Error("useNote must be used within an NoteProvider");
  }

  return context;
}
