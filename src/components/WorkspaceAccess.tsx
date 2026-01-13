import { useState } from 'react';
import { Lock, Key, Shield, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface WorkspaceAccessProps {
  onAccess: (key: string, password: string) => boolean;
}

export const WorkspaceAccess = ({ onAccess }: WorkspaceAccessProps) => {
  const [workspaceKey, setWorkspaceKey] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!workspaceKey.trim() || !password.trim()) {
      setError('Both fields are required');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate encryption delay
    await new Promise(r => setTimeout(r, 500));
    
    const success = onAccess(workspaceKey.trim(), password);
    
    if (!success) {
      setError('Invalid password for this workspace');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 secure-gradient" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl accent-gradient mb-4 glow-effect">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">SecureNotes</h1>
          <p className="text-muted-foreground">Zero-knowledge encrypted workspace</p>
        </div>

        {/* Access Form */}
        <div className="glass-panel rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
                <Key className="w-4 h-4 text-primary" />
                Workspace Key
              </label>
              <Input
                type="text"
                value={workspaceKey}
                onChange={(e) => setWorkspaceKey(e.target.value)}
                placeholder="Enter your workspace key"
                className="input-secure h-12"
                autoComplete="off"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-secure h-12 pr-12"
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-destructive text-sm animate-fade-in">{error}</p>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 btn-primary text-base gap-2"
            >
              {isLoading ? (
                'Decrypting...'
              ) : (
                <>
                  Access Workspace
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border/50">
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              Your password never leaves your browser. All notes are encrypted client-side using AES-256.
            </p>
          </div>
        </div>

        {/* Security badges */}
        <div className="flex items-center justify-center gap-4 mt-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3" />
            End-to-end encrypted
          </span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3" />
            Zero-knowledge
          </span>
        </div>
      </div>
    </div>
  );
};
