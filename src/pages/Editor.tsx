import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  deriveKeyFromPassword,
  encryptText,
  decryptText,
} from "../lib/crypto";
import { logout } from "../lib/session";
import "../styles/editor.css";

type NoteRow = {
  id: string;
  title_cipher: string;
  title_iv: string;
  content_cipher: string;
  content_iv: string;
  last_saved_at: string | null;
  created_at: string;
};

type DecryptedNote = NoteRow & {
  title_plain: string;
};

export default function Editor() {
  const workspaceId = localStorage.getItem("workspace_id")!;
  const workspaceKey = localStorage.getItem("workspace_key")!;

  const [cryptoKey, setCryptoKey] = useState<CryptoKey | null>(null);
  const [notes, setNotes] = useState<DecryptedNote[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const saveTimer = useRef<number | null>(null);

  /* ---------------- INIT ---------------- */
  useEffect(() => {
    async function init() {
      const { data: ws } = await supabase
        .from("workspaces")
        .select("*")
        .eq("id", workspaceId)
        .single();

      const key = await deriveKeyFromPassword(workspaceKey, ws.kdf_salt);
      setCryptoKey(key);

      const { data: rows } = await supabase
        .from("notes")
        .select("*")
        .eq("workspace_id", workspaceId)
        .order("last_saved_at", { ascending: false });

      if (!rows || rows.length === 0) {
        await createNewNote(key);
        return;
      }

      const decrypted: DecryptedNote[] = [];
      for (const n of rows) {
        const titlePlain = await decryptText(
          n.title_cipher,
          n.title_iv,
          key
        );
        decrypted.push({ ...n, title_plain: titlePlain });
      }

      setNotes(decrypted);
      openNote(decrypted[0]);
    }

    init();
  }, []);

  /* ---------------- OPEN ---------------- */
  async function openNote(note: DecryptedNote) {
    if (!cryptoKey) return;

    const contentPlain = await decryptText(
      note.content_cipher,
      note.content_iv,
      cryptoKey
    );

    setActiveNoteId(note.id);
    setTitle(note.title_plain);
    setContent(contentPlain);
  }

  /* ---------------- CREATE ---------------- */
  async function createNewNote(key: CryptoKey) {
    const titleEnc = await encryptText("Untitled", key);
    const contentEnc = await encryptText("", key);

    const { data } = await supabase
      .from("notes")
      .insert({
        workspace_id: workspaceId,
        title_cipher: titleEnc.cipher,
        title_iv: titleEnc.iv,
        content_cipher: contentEnc.cipher,
        content_iv: contentEnc.iv,
        last_saved_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (!data) return;

    const newNote: DecryptedNote = {
      ...data,
      title_plain: "Untitled",
    };

    setNotes((prev) => [newNote, ...prev]);
    openNote(newNote);
  }

  /* ---------------- AUTOSAVE ---------------- */
  function triggerSave(updatedTitle: string, updatedContent: string) {
    if (!cryptoKey || !activeNoteId) return;

    if (saveTimer.current) clearTimeout(saveTimer.current);

    saveTimer.current = window.setTimeout(async () => {
      const titleEnc = await encryptText(updatedTitle, cryptoKey);
      const contentEnc = await encryptText(updatedContent, cryptoKey);

      await supabase
        .from("notes")
        .update({
          title_cipher: titleEnc.cipher,
          title_iv: titleEnc.iv,
          content_cipher: contentEnc.cipher,
          content_iv: contentEnc.iv,
          last_saved_at: new Date().toISOString(),
        })
        .eq("id", activeNoteId);

      setNotes((prev) =>
        prev.map((n) =>
          n.id === activeNoteId
            ? {
                ...n,
                title_plain: updatedTitle,
                last_saved_at: new Date().toISOString(),
              }
            : n
        )
      );
    }, 600);
  }

  /* ---------------- DELETE ---------------- */
  async function deleteNote(id: string) {
    if (!confirm("Delete this note permanently?")) return;

    await supabase.from("notes").delete().eq("id", id);

    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);

    if (remaining.length > 0) openNote(remaining[0]);
    else if (cryptoKey) createNewNote(cryptoKey);
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="editor-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="logo">🔐 SecureNotes</span>
          <button
            className="new-note-btn"
            onClick={() => cryptoKey && createNewNote(cryptoKey)}
          >
            + New
          </button>
        </div>

        <div className="notes-list">
          {notes.map((note) => (
            <div
              key={note.id}
              className={`note-item ${
                note.id === activeNoteId ? "active" : ""
              }`}
              onClick={() => openNote(note)}
            >
              <div className="note-title">{note.title_plain}</div>
              <span
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNote(note.id);
                }}
              >
                🗑
              </span>
            </div>
          ))}
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="editor-pane">
        <input
          className="title-input"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            triggerSave(e.target.value, content);
          }}
          placeholder="Note title"
        />

        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            triggerSave(title, e.target.value);
          }}
          placeholder="Start writing securely…"
        />
      </main>
    </div>
  );
}
