import { useState, useCallback, useEffect, useRef } from 'react';
import { Note, Workspace, SaveStatus } from '@/types/workspace';

const generateId = () => Math.random().toString(36).substring(2, 15);

const getStorageKey = (workspaceKey: string) => `workspace_${workspaceKey}`;

export const useWorkspace = () => {
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [lastSavedTime, setLastSavedTime] = useState<Date | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activeNote = workspace?.notes.find(n => n.id === activeNoteId) || null;

  const openWorkspace = useCallback((key: string, password: string): boolean => {
    const storageKey = getStorageKey(key);
    const stored = localStorage.getItem(storageKey);
    
    if (stored) {
      try {
        // In real app, decrypt with password here
        const data = JSON.parse(stored);
        if (data.passwordHash !== btoa(password)) {
          return false;
        }
        setWorkspace(data.workspace);
        if (data.workspace.notes.length > 0) {
          setActiveNoteId(data.workspace.notes[0].id);
        }
        return true;
      } catch {
        return false;
      }
    } else {
      // Create new workspace
      const newWorkspace: Workspace = {
        key,
        notes: [],
        createdAt: new Date().toISOString(),
      };
      const data = {
        workspace: newWorkspace,
        passwordHash: btoa(password), // In real app, use proper hashing
      };
      localStorage.setItem(storageKey, JSON.stringify(data));
      setWorkspace(newWorkspace);
      return true;
    }
  }, []);

  const saveWorkspace = useCallback(() => {
    if (!workspace) return;
    
    setSaveStatus('saving');
    const storageKey = getStorageKey(workspace.key);
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const data = JSON.parse(stored);
      data.workspace = workspace;
      localStorage.setItem(storageKey, JSON.stringify(data));
    }
    
    setTimeout(() => {
      setSaveStatus('saved');
      setLastSavedTime(new Date());
    }, 300);
  }, [workspace]);

  const createNote = useCallback(() => {
    if (!workspace) return;
    
    const now = new Date().toISOString();
    const newNote: Note = {
      id: generateId(),
      title: 'Untitled Note',
      content: '',
      createdAt: now,
      lastSavedAt: now,
    };
    
    setWorkspace(prev => prev ? {
      ...prev,
      notes: [newNote, ...prev.notes],
    } : null);
    setActiveNoteId(newNote.id);
  }, [workspace]);

  const updateNote = useCallback((id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => {
    setWorkspace(prev => {
      if (!prev) return null;
      return {
        ...prev,
        notes: prev.notes.map(note =>
          note.id === id
            ? { ...note, ...updates, lastSavedAt: new Date().toISOString() }
            : note
        ),
      };
    });
    
    // Debounced autosave
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    setSaveStatus('saving');
    saveTimeoutRef.current = setTimeout(() => {
      saveWorkspace();
    }, 1500);
  }, [saveWorkspace]);

  const deleteNote = useCallback((id: string) => {
    setWorkspace(prev => {
      if (!prev) return null;
      const filtered = prev.notes.filter(note => note.id !== id);
      return { ...prev, notes: filtered };
    });
    
    if (activeNoteId === id) {
      setActiveNoteId(workspace?.notes.find(n => n.id !== id)?.id || null);
    }
  }, [activeNoteId, workspace]);

  const deleteNotesByDate = useCallback((date: string) => {
    setWorkspace(prev => {
      if (!prev) return null;
      const filtered = prev.notes.filter(note => {
        const noteDate = new Date(note.lastSavedAt).toDateString();
        return noteDate !== new Date(date).toDateString();
      });
      return { ...prev, notes: filtered };
    });
  }, []);

  const closeWorkspace = useCallback(() => {
    saveWorkspace();
    setWorkspace(null);
    setActiveNoteId(null);
    setSaveStatus('idle');
  }, [saveWorkspace]);

  // Save on workspace change
  useEffect(() => {
    if (workspace) {
      saveWorkspace();
    }
  }, [workspace?.notes.length]);

  return {
    workspace,
    activeNote,
    activeNoteId,
    saveStatus,
    lastSavedTime,
    openWorkspace,
    createNote,
    updateNote,
    deleteNote,
    deleteNotesByDate,
    setActiveNoteId,
    closeWorkspace,
  };
};
