import { Link, useLocation, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  Upload,
  FileText,
  History,
  Target,
  RefreshCw,
  FileCheck,
  Mail,
  ListChecks,
  Settings,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useUser } from '../contexts/UserContext';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  comingSoon?: boolean;
}

const activeRoutes: NavItem[] = [
  { label: 'Overview', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'Upload Resume', path: '/upload', icon: <Upload className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'ATS Score', path: '/ats-score', icon: <Target className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'Resume Rewriter', path: '/rewriter', icon: <RefreshCw className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'Resume Generator', path: '/generator', icon: <FileText className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'JD Match', path: '/jd-match', icon: <FileCheck className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'Cover Letter', path: '/cover-letter', icon: <Mail className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'Progress Tracker', path: '/progress', icon: <ListChecks className="w-5 h-5" strokeWidth={1.5} /> },
  { label: 'History', path: '/history', icon: <History className="w-5 h-5" strokeWidth={1.5} /> },
];

const featureRoutes: NavItem[] = [];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useUser();

  return (
    <aside
      className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen fixed left-0 top-0"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="p-4">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 group"
          role="button"
          aria-label="Go to dashboard"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-sidebar-foreground" style={{ fontSize: '15px', fontWeight: 500, letterSpacing: '-0.01em' }}>
            Resume Analyzer
          </span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-8">
        <div>
          <div className="px-3 mb-2 text-xs text-muted-foreground uppercase tracking-wider">
            Features
          </div>
          <nav className="space-y-2">
            {activeRoutes.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:brightness-105'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {featureRoutes.length > 0 && (
          <div>
            <div className="px-3 mb-2 text-xs text-muted-foreground uppercase tracking-wider">
              Coming Soon
            </div>
            <nav className="space-y-2">
              {featureRoutes.map((item) => (
                <div
                  key={item.path}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground opacity-50 cursor-not-allowed"
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {item.comingSoon && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      Coming soon
                    </span>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>

      <div className="border-t border-sidebar-border p-4 space-y-2">
        <Link
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:brightness-105 transition-all"
        >
          <Settings className="w-5 h-5" strokeWidth={1.5} />
          <span>Settings</span>
        </Link>
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:brightness-105 transition-all"
        >
          <LogOut className="w-5 h-5" strokeWidth={1.5} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
