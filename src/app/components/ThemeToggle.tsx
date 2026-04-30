import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useState } from 'react';

type ThemeToggleVariant = 'icon-only' | 'pill' | 'dropdown';

interface ThemeToggleProps {
  variant?: ThemeToggleVariant;
}

export function ThemeToggle({ variant = 'icon-only' }: ThemeToggleProps) {
  const { theme, setTheme, effectiveTheme } = useTheme();
  const [showTooltip, setShowTooltip] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (variant === 'icon-only') {
    return (
      <div className="relative">
        <button
          onClick={() => setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="p-2 rounded-lg hover:bg-accent hover:brightness-105 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          aria-label={`Switch to ${effectiveTheme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {effectiveTheme === 'dark' ? (
            <Sun className="w-5 h-5" strokeWidth={1.5} />
          ) : (
            <Moon className="w-5 h-5" strokeWidth={1.5} />
          )}
        </button>
        {showTooltip && (
          <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-lg whitespace-nowrap z-50">
            {effectiveTheme === 'dark' ? 'Light mode' : 'Dark mode'}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'pill') {
    return (
      <div className="inline-flex items-center bg-secondary rounded-lg p-1">
        <button
          onClick={() => setTheme('light')}
          className={`px-3 py-1 rounded-md text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
            effectiveTheme === 'light'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground hover:brightness-105'
          }`}
          aria-pressed={effectiveTheme === 'light'}
        >
          Light
        </button>
        <button
          onClick={() => setTheme('dark')}
          className={`px-3 py-1 rounded-md text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
            effectiveTheme === 'dark'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground hover:brightness-105'
          }`}
          aria-pressed={effectiveTheme === 'dark'}
        >
          Dark
        </button>
      </div>
    );
  }

  if (variant === 'dropdown') {
    return (
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="px-3 py-2 rounded-lg hover:bg-accent hover:brightness-105 transition-all flex items-center gap-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
        >
          {theme === 'light' && <Sun className="w-5 h-5" strokeWidth={1.5} />}
          {theme === 'dark' && <Moon className="w-5 h-5" strokeWidth={1.5} />}
          {theme === 'system' && <Monitor className="w-5 h-5" strokeWidth={1.5} />}
          <span className="capitalize">{theme}</span>
        </button>
        {dropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setDropdownOpen(false)}
            />
            <div className="absolute top-full mt-2 right-0 bg-popover border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] overflow-hidden z-50 min-w-[140px]">
              {(['light', 'dark', 'system'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTheme(t);
                    setDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 flex items-center gap-2 text-sm hover:bg-accent hover:brightness-105 transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
                    theme === t ? 'bg-primary text-primary-foreground' : 'text-foreground'
                  }`}
                >
                  {t === 'light' && <Sun className="w-5 h-5" strokeWidth={1.5} />}
                  {t === 'dark' && <Moon className="w-5 h-5" strokeWidth={1.5} />}
                  {t === 'system' && <Monitor className="w-5 h-5" strokeWidth={1.5} />}
                  <span className="capitalize">{t}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  return null;
}
