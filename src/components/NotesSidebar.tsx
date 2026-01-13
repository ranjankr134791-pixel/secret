import { useState, useMemo } from 'react';
import { Plus, Search, FileText, Trash2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Note } from '@/types/workspace';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

interface NotesSidebarProps {
  notes: Note[];
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onDeleteNote: (id: string) => void;
  selectedDate: Date | null;
  onSelectDate: (date: Date | null) => void;
}

export const NotesSidebar = ({
  notes,
  activeNoteId,
  onSelectNote,
  onCreateNote,
  onDeleteNote,
  selectedDate,
  onSelectDate,
}: NotesSidebarProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotes = useMemo(() => {
    let filtered = notes;
    
    if (selectedDate) {
      filtered = filtered.filter(note => {
        const noteDate = new Date(note.lastSavedAt).toDateString();
        return noteDate === selectedDate.toDateString();
      });
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        note =>
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query)
      );
    }
    
    return filtered.sort((a, b) => 
      new Date(b.lastSavedAt).getTime() - new Date(a.lastSavedAt).getTime()
    );
  }, [notes, searchQuery, selectedDate]);

  const noteDates = useMemo(() => {
    const dates = new Set<string>();
    notes.forEach(note => {
      dates.add(new Date(note.lastSavedAt).toDateString());
    });
    return Array.from(dates).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  }, [notes]);

  const formatNoteDate = (dateString: string) => {
    const date = parseISO(dateString);
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'MMM d');
  };

  const formatTime = (dateString: string) => {
    return format(parseISO(dateString), 'HH:mm');
  };

  return (
    <div className="h-full flex flex-col bg-sidebar">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-sidebar-foreground">Notes</h2>
          <Button
            onClick={onCreateNote}
            size="sm"
            className="btn-primary h-8 w-8 p-0"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-secure pl-9 h-9 text-sm"
          />
        </div>
      </div>

      {/* Date filter */}
      <div className="p-3 border-b border-sidebar-border">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-1">
          <button
            onClick={() => onSelectDate(null)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              !selectedDate
                ? 'bg-primary text-primary-foreground'
                : 'bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80'
            }`}
          >
            All
          </button>
          {noteDates.slice(0, 5).map(dateStr => {
            const date = new Date(dateStr);
            const isSelected = selectedDate?.toDateString() === dateStr;
            return (
              <button
                key={dateStr}
                onClick={() => onSelectDate(isSelected ? null : date)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                  isSelected
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80'
                }`}
              >
                <Calendar className="w-3 h-3" />
                {isToday(date) ? 'Today' : isYesterday(date) ? 'Yesterday' : format(date, 'MMM d')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
            <FileText className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">No notes found</p>
            {notes.length === 0 && (
              <Button
                onClick={onCreateNote}
                variant="ghost"
                size="sm"
                className="mt-2 text-primary"
              >
                Create your first note
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className={`group sidebar-item ${
                  activeNoteId === note.id ? 'sidebar-item-active' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">
                      {note.title || 'Untitled'}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {note.content.slice(0, 50) || 'Empty note'}
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-1">
                      {formatNoteDate(note.lastSavedAt)} · {formatTime(note.lastSavedAt)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteNote(note.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
