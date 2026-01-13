import { toDateKey } from "./date";

export function groupNotesByDate(notes: any[]) {
  const map: Record<string, any[]> = {};

  for (const note of notes) {
    const key = toDateKey(note.last_saved_at);
    if (!map[key]) map[key] = [];
    map[key].push(note);
  }

  return map;
}
