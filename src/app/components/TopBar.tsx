import { Bell, Copy, Download, RefreshCw, Edit } from 'lucide-react';
import { Button } from './Button';
import { ThemeToggle } from './ThemeToggle';
import { useUser } from '../contexts/UserContext';
import { useState } from 'react';

interface TopBarProps {
  title: string;
  actions?: 'dashboard' | 'profile' | 'none';
  onCopy?: () => void;
  onDownload?: () => void;
  onReanalyze?: () => void;
  onEditProfile?: () => void;
}

export function TopBar({
  title,
  actions = 'none',
  onCopy,
  onDownload,
  onReanalyze,
  onEditProfile,
}: TopBarProps) {
  const { user } = useUser();
  const [notificationCount] = useState(3);
  const [showNotifications, setShowNotifications] = useState(false);

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return parts[0][0] + parts[parts.length - 1][0];
    }
    return name.substring(0, 2);
  };

  const initials = user ? getInitials(user.name).toUpperCase() : 'U';

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <h1>{title}</h1>

      <div className="flex items-center gap-3">
        {actions === 'dashboard' && (
          <>
            <Button variant="ghost" onClick={onCopy}>
              <Copy className="w-5 h-5" strokeWidth={1.5} />
              Copy
            </Button>
            <Button variant="ghost" onClick={onDownload}>
              <Download className="w-5 h-5" strokeWidth={1.5} />
              Download
            </Button>
            <Button variant="secondary" onClick={onReanalyze}>
              <RefreshCw className="w-5 h-5" strokeWidth={1.5} />
              Re-analyze
            </Button>
          </>
        )}

        {actions === 'profile' && (
          <Button variant="primary" onClick={onEditProfile}>
            <Edit className="w-5 h-5" strokeWidth={1.5} />
            Edit Profile
          </Button>
        )}

        <ThemeToggle variant="icon-only" />

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-accent hover:brightness-105 transition-all relative focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            aria-label={`Notifications, ${notificationCount} unread`}
            aria-haspopup="true"
            aria-expanded={showNotifications}
          >
            <Bell className="w-5 h-5" />
            {notificationCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            )}
          </button>
          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute top-full right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] z-50 p-4">
                <h3 className="mb-3">Notifications</h3>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-accent rounded">
                    <p>Your resume analysis is complete</p>
                    <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                  </div>
                  <div className="p-2 bg-accent rounded">
                    <p>New feature: ATS Score available soon</p>
                    <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                  </div>
                  <div className="p-2 bg-accent rounded">
                    <p>Welcome to Resume Analyzer!</p>
                    <p className="text-xs text-muted-foreground mt-1">3 days ago</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <button
          className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm hover:brightness-105 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          aria-label="User menu"
          title={user?.name || 'User'}
        >
          <span>{initials}</span>
        </button>
      </div>
    </header>
  );
}
