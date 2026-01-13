import { useEffect, useState } from "react";
import { openWorkspace } from "../lib/workspace";
import { getDecryptedNotes } from "../lib/notes";
import { todayKey } from "../lib/date";
import { groupNotesByDate } from "../lib/noteGrouping";

export default function Workspace({
  workspaceKey,
  password
}: {
  workspaceKey: string;
  password: string;
}) {
  const [notes, setNotes] = useState<any[]>([]);
  const [grouped, setGrouped] = useState<Record<string, any[]>>({});
  const [selectedDate, setSelectedDate] = useState(todayKey());
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const { workspace, cryptoKey } = await openWorkspace(
          workspaceKey,
          password
        );

        const allNotes = await getDecryptedNotes(
          workspace.id,
          cryptoKey
        );

        setNotes(allNotes);
        setGrouped(groupNotesByDate(allNotes));
      } catch (err: any) {
        if (err.message === "INVALID_PASSWORD") {
          setError("❌ Wrong password");
        } else {
          setError("Something went wrong");
        }
      }
    }

    load();
  }, [workspaceKey, password]);

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  const visibleNotes = grouped[selectedDate] || [];

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* DATE SIDEBAR */}
      <aside style={{ width: 220, padding: 10 }}>
        <h3>Dates</h3>

        <button onClick={() => setSelectedDate(todayKey())}>
          Today
        </button>

        <ul>
          {Object.keys(grouped)
            .sort()
            .reverse()
            .map((date) => (
              <li key={date}>
                <button
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </button>
              </li>
            ))}
        </ul>
      </aside>

      {/* NOTES LIST */}
      <main style={{ flex: 1, padding: 20 }}>
        <h3>Notes for {selectedDate}</h3>

        {visibleNotes.length === 0 && (
          <p>No notes on this date</p>
        )}

        {visibleNotes.map((note) => (
          <div key={note.id} style={{ marginBottom: 15 }}>
            <strong>{note.title}</strong>
            <p>{note.content}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
