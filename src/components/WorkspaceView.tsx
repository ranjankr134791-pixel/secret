import { useState } from 'react';
import { NotesSidebar } from './NotesSidebar';
import { NoteEditor } from './NoteEditor';
import { WorkspaceHeader } from './WorkspaceHeader';
import { Workspace, Note, SaveStatus } from '@/types/workspace';

interface WorkspaceViewProps {
  workspace: Workspace;
  activeNote: Note | null;
  activeNoteId: string | null;
  saveStatus: SaveStatus;
  lastSavedTime: Date | null;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onUpdateNote: (id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => void;
  onDeleteNote: (id: string) => void;
  onDeleteNotesByDate: (date: string) => void;
  onLogout: () => void;
}

export const WorkspaceView = ({
  workspace,
  activeNote,
  activeNoteId,
  saveStatus,
  lastSavedTime,
  onSelectNote,
  onCreateNote,
  onUpdateNote,
  onDeleteNote,
  onDeleteNotesByDate,
  onLogout,
}: WorkspaceViewProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <div className="h-screen flex flex-col">
      <WorkspaceHeader
        workspaceKey={workspace.key}
        notes={workspace.notes}
        onLogout={onLogout}
        onDestroyByDate={onDeleteNotesByDate}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-72 border-r border-border/50 flex-shrink-0">
          <NotesSidebar
            notes={workspace.notes}
            activeNoteId={activeNoteId}
            onSelectNote={onSelectNote}
            onCreateNote={onCreateNote}
            onDeleteNote={onDeleteNote}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
        </div>
        
        {/* Editor */}
        <div className="flex-1">
          <NoteEditor
            note={activeNote}
            saveStatus={saveStatus}
            lastSavedTime={lastSavedTime}
            onUpdateNote={onUpdateNote}
          />
        </div>
      </div>
    </div>
  );
};
