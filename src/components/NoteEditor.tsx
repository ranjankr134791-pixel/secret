import { useEffect, useRef, useState } from 'react';
import { Check, Clock, AlertCircle, Lock, FileText } from 'lucide-react';
import { Note, SaveStatus } from '@/types/workspace';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';

interface NoteEditorProps {
  note: Note | null;
  saveStatus: SaveStatus;
  lastSavedTime: Date | null;
  onUpdateNote: (id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => void;
}

export const NoteEditor = ({
  note,
  saveStatus,
  lastSavedTime,
  onUpdateNote,
}: NoteEditorProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [localTitle, setLocalTitle] = useState('');
  const [localContent, setLocalContent] = useState('');

  useEffect(() => {
    if (note) {
      setLocalTitle(note.title);
      setLocalContent(note.content);
    }
  }, [note?.id]);

  const handleTitleChange = (value: string) => {
    setLocalTitle(value);
    if (note) {
      onUpdateNote(note.id, { title: value });
    }
  };

  const handleContentChange = (value: string) => {
    setLocalContent(value);
    if (note) {
      onUpdateNote(note.id, { content: value });
    }
  };

  if (!note) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
        <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 opacity-50" />
        </div>
        <p className="text-lg font-medium">No note selected</p>
        <p className="text-sm mt-1">Select a note or create a new one</p>
      </div>
    );
  }

  const renderSaveStatus = () => {
    switch (saveStatus) {
      case 'saving':
        return (
          <span className="flex items-center gap-1.5 status-saving text-sm">
            <Clock className="w-3.5 h-3.5" />
            Saving...
          </span>
        );
      case 'saved':
        return (
          <span className="flex items-center gap-1.5 status-saved text-sm">
            <Check className="w-3.5 h-3.5" />
            Saved {lastSavedTime && format(lastSavedTime, 'HH:mm')}
          </span>
        );
      case 'error':
        return (
          <span className="flex items-center gap-1.5 text-destructive text-sm">
            <AlertCircle className="w-3.5 h-3.5" />
            Failed to save
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Editor header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Lock className="w-3 h-3 text-primary" />
          <span>Encrypted</span>
        </div>
        {renderSaveStatus()}
      </div>

      {/* Title */}
      <div className="px-6 py-4">
        <Input
          type="text"
          value={localTitle}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Note title"
          className="border-none bg-transparent text-2xl font-semibold h-auto p-0 focus-visible:ring-0 placeholder:text-muted-foreground/50"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Created {format(new Date(note.createdAt), 'MMM d, yyyy · HH:mm')}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 pb-6">
        <textarea
          ref={textareaRef}
          value={localContent}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="Start writing..."
          className="w-full h-full resize-none bg-transparent note-editor text-base leading-relaxed focus:outline-none placeholder:text-muted-foreground/40"
        />
      </div>
    </div>
  );
};
