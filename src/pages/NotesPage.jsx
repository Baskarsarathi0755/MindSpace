
import { useState } from "react";
import { useNotes } from "../context/NotesContext";

function NotesPage() {
  const {
    notes,
    loading,
    addNote,
    updateNote,
    deleteNote: removeNote
  } = useNotes();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Save a new note or update an existing note
  const saveNote = async (event) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) return;

    try {
      if (editingId !== null) {
        await updateNote(editingId, {
          title: title.trim(),
          content: content.trim()
        });
      } else {
        await addNote({
          title: title.trim(),
          content: content.trim(),
          date: new Date().toLocaleDateString()
        });
      }

      clearEditor();
    } catch (error) {
      console.error("Failed to save note:", error);
    }
  };

  // Clear the editor
  const clearEditor = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
  };

  // Load a note into the editor
  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete a note
  const deleteNote = async (id) => {
    try {
      await removeNote(id);

      if (editingId === id) {
        clearEditor();
      }
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  // Search notes by title or content
  const filteredNotes = notes.filter((note) =>
    `${note.title || ""} ${note.content || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Show loading state
  if (loading) {
    return (
      <div className="auth-loading">
        Loading your journal...
      </div>
    );
  }

  return (
    <div className="editorial-notes-page">

      {/* Journal introduction */}
      <section className="notes-hero">
        <div className="notes-hero-content">
          <span className="dashboard-eyebrow">
            YOUR PERSONAL JOURNAL
          </span>

          <h1>
            Thoughts become <span>things.</span>
          </h1>

          <p>
            A quiet place for your ideas, reflections,
            plans, and little moments of inspiration.
          </p>
        </div>

        <div className="notes-hero-decoration">
          <span>✳</span>
          <p>
            "Write it down.
            <br />
            Give it space to grow."
          </p>
          <small>MINDSPACE JOURNAL</small>
        </div>
      </section>

      {/* Writing area */}
      <section className="journal-editor">

        <div className="journal-editor-heading">
          <div>
            <span className="dashboard-eyebrow">
              {editingId !== null ? "CONTINUE WRITING" : "A FRESH PAGE"}
            </span>

            <h2>
              {editingId !== null
                ? "Edit your thoughts."
                : "What's on your mind?"}
            </h2>
          </div>

          <span className="journal-pen">✎</span>
        </div>

        <form className="journal-form" onSubmit={saveNote}>

          <input
            type="text"
            placeholder="Give your note a title..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <textarea
            placeholder="Start writing your thoughts here..."
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={6}
          />

          <div className="journal-form-footer">
            <span>
              {content.trim().length} characters
            </span>

            <div className="journal-form-actions">
              {editingId !== null && (
                <button
                  type="button"
                  className="journal-cancel-button"
                  onClick={clearEditor}
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                className="journal-save-button"
                disabled={!title.trim() || !content.trim()}
              >
                {editingId !== null
                  ? "Save Changes"
                  : "+ Save Note"}
              </button>
            </div>
          </div>

        </form>
      </section>

      {/* Saved notes */}
      <section className="journal-library">

        <div className="journal-library-heading">
          <div>
            <span className="dashboard-eyebrow">
              YOUR COLLECTION
            </span>

            <h2>Pages from your mind.</h2>

            <p>
              Every idea deserves a place to live.
            </p>
          </div>

          <span className="journal-note-count">
            {notes.length} {notes.length === 1 ? "NOTE" : "NOTES"}
          </span>
        </div>

        {/* Search */}
        <div className="journal-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Find a thought or idea..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {/* Notes grid */}
        <div className="journal-notes-grid">

          {filteredNotes.length === 0 ? (
            <div className="journal-empty-state">
              <span>✳</span>

              <h3>
                {search
                  ? "No matching thoughts."
                  : "Your first page is waiting."}
              </h3>

              <p>
                {search
                  ? "Try another search keyword."
                  : "Start writing above and save your first journal entry."}
              </p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <article
                className="journal-note-card"
                key={note.id}
              >

                <div className="journal-note-top">
                  <span className="journal-note-symbol">
                    ✳
                  </span>

                  <span className="journal-note-date">
                    {note.date || "Personal note"}
                  </span>
                </div>

                <h3>{note.title}</h3>

                <p>{note.content}</p>

                <div className="journal-note-actions">

                  <button
                    type="button"
                    onClick={() => editNote(note)}
                  >
                    Edit note
                  </button>

                  <button
                    type="button"
                    className="journal-delete-button"
                    onClick={() => deleteNote(note.id)}
                  >
                    Delete
                  </button>

                </div>

              </article>
            ))
          )}

        </div>

      </section>

    </div>
  );
}

export default NotesPage;
