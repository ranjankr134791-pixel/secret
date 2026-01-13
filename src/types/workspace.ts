export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  lastSavedAt: string;
}

export interface Workspace {
  key: string;
  notes: Note[];
  createdAt: string;
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
