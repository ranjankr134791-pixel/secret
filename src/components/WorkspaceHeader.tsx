import { useState } from 'react';
import { Shield, LogOut, Settings, Trash2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Note } from '@/types/workspace';
import { format } from 'date-fns';

interface WorkspaceHeaderProps {
  workspaceKey: string;
  notes: Note[];
  onLogout: () => void;
  onDestroyByDate: (date: string) => void;
}

export const WorkspaceHeader = ({
  workspaceKey,
  notes,
  onLogout,
  onDestroyByDate,
}: WorkspaceHeaderProps) => {
  const [showDestroyDialog, setShowDestroyDialog] = useState(false);
  const [destroyDate, setDestroyDate] = useState<Date | undefined>();
  const [confirmPassword, setConfirmPassword] = useState('');

  const notesToDestroy = destroyDate
    ? notes.filter(note => {
        const noteDate = new Date(note.lastSavedAt).toDateString();
        return noteDate === destroyDate.toDateString();
      })
    : [];

  const handleDestroy = () => {
    if (destroyDate && confirmPassword) {
      onDestroyByDate(destroyDate.toISOString());
      setShowDestroyDialog(false);
      setDestroyDate(undefined);
      setConfirmPassword('');
    }
  };

  return (
    <>
      <header className="h-14 border-b border-border/50 px-4 flex items-center justify-between bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center">
            <Shield className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold">SecureNotes</h1>
            <p className="text-xs text-muted-foreground font-mono">{workspaceKey}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="btn-ghost h-9 w-9">
                <Settings className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                onClick={() => setShowDestroyDialog(true)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Self-destruct by date
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Lock workspace
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Self-destruct dialog */}
      <Dialog open={showDestroyDialog} onOpenChange={setShowDestroyDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Self-Destruct Notes
            </DialogTitle>
            <DialogDescription>
              Permanently delete all notes from a specific date. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Select date</label>
              <Calendar
                mode="single"
                selected={destroyDate}
                onSelect={setDestroyDate}
                className="rounded-md border border-border"
              />
            </div>

            {destroyDate && (
              <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20 animate-fade-in">
                <p className="text-sm font-medium text-destructive">
                  {notesToDestroy.length} note{notesToDestroy.length !== 1 ? 's' : ''} will be destroyed
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  From {format(destroyDate, 'MMMM d, yyyy')}
                </p>
              </div>
            )}

            {destroyDate && notesToDestroy.length > 0 && (
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Confirm password
                </label>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Enter your workspace password"
                  className="input-secure"
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setShowDestroyDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDestroy}
              disabled={!destroyDate || !confirmPassword || notesToDestroy.length === 0}
            >
              Destroy {notesToDestroy.length} note{notesToDestroy.length !== 1 ? 's' : ''}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
