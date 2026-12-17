
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

import { db } from "../firebase";
import { useAuth } from "./AuthContext";

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const { user } = useAuth();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load notes from Firestore
  useEffect(() => {
    if (!user) {
      setNotes([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const notesRef = collection(db, "users", user.uid, "notes");

    const unsubscribe = onSnapshot(
      notesRef,
      (snapshot) => {
        const notesList = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        }));

        setNotes(notesList);
        setLoading(false);
      },
      (error) => {
        console.error("Error loading notes:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Add a new note
  const addNote = async (noteData) => {
    if (!user) return;

    try {
      await addDoc(
        collection(db, "users", user.uid, "notes"),
        noteData
      );
    } catch (error) {
      console.error("Error adding note:", error);
      throw error;
    }
  };

  // Update an existing note
  const updateNote = async (noteId, updatedData) => {
    if (!user) return;

    try {
      const noteRef = doc(
        db,
        "users",
        user.uid,
        "notes",
        noteId
      );

      await updateDoc(noteRef, updatedData);
    } catch (error) {
      console.error("Error updating note:", error);
      throw error;
    }
  };

  // Delete an existing note
  const deleteNote = async (noteId) => {
    if (!user) return;

    try {
      const noteRef = doc(
        db,
        "users",
        user.uid,
        "notes",
        noteId
      );

      await deleteDoc(noteRef);
    } catch (error) {
      console.error("Error deleting note:", error);
      throw error;
    }
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        addNote,
        updateNote,
        deleteNote
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  return useContext(NotesContext);
}
