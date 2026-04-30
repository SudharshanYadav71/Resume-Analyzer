import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface LayoutProps {
  children: ReactNode;
  title: string;
  actions?: 'dashboard' | 'profile' | 'none';
  onCopy?: () => void;
  onDownload?: () => void;
  onReanalyze?: () => void;
  onEditProfile?: () => void;
}

export function Layout({
  children,
  title,
  actions,
  onCopy,
  onDownload,
  onReanalyze,
  onEditProfile,
}: LayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <TopBar
          title={title}
          actions={actions}
          onCopy={onCopy}
          onDownload={onDownload}
          onReanalyze={onReanalyze}
          onEditProfile={onEditProfile}
        />
        <main className="flex-1 overflow-auto">
          <div className="max-w-[1280px] mx-auto p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
