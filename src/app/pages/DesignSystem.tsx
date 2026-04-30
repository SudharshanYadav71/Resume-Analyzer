import { Button } from '../components/Button';
import { ThemeToggle } from '../components/ThemeToggle';
import { Sparkles } from 'lucide-react';
import { useState } from 'react';

export function DesignSystem() {
  const [loadingStates, setLoadingStates] = useState({
    primary: false,
    secondary: false,
    ghost: false,
  });

  const simulateLoading = (variant: 'primary' | 'secondary' | 'ghost') => {
    setLoadingStates((prev) => ({ ...prev, [variant]: true }));
    setTimeout(() => {
      setLoadingStates((prev) => ({ ...prev, [variant]: false }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div>
          <h1 className="mb-2">Resume Analyzer Design System</h1>
          <p className="text-muted-foreground">
            Component library and design specifications
          </p>
        </div>

        <section className="bg-card border border-border rounded-xl p-6">
          <h2 className="mb-6">Theme Toggle Variants</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h4>Icon Only</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Compact toggle with tooltip
              </p>
              <ThemeToggle variant="icon-only" />
            </div>

            <div className="space-y-3">
              <h4>Pill Toggle</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Segmented control style
              </p>
              <ThemeToggle variant="pill" />
            </div>

            <div className="space-y-3">
              <h4>Dropdown</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Full options including System
              </p>
              <ThemeToggle variant="dropdown" />
            </div>
          </div>
        </section>

        <section className="bg-card border border-border rounded-xl p-6">
          <h2 className="mb-6">Button Component Spec</h2>
          <div className="space-y-8">
            <div>
              <h3 className="mb-4">Primary Variant</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Default</p>
                  <Button variant="primary">Primary</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Hover (hover to see)</p>
                  <Button variant="primary">Hover Me</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Active/Pressed</p>
                  <Button variant="primary">Click Me</Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    ↑ Click to see ripple
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Loading</p>
                  <Button
                    variant="primary"
                    loading={loadingStates.primary}
                    onClick={() => simulateLoading('primary')}
                  >
                    {loadingStates.primary ? 'Loading...' : 'Load'}
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">Secondary Variant</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Default</p>
                  <Button variant="secondary">Secondary</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Hover</p>
                  <Button variant="secondary">Hover Me</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Active/Pressed</p>
                  <Button variant="secondary">Click Me</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Loading</p>
                  <Button
                    variant="secondary"
                    loading={loadingStates.secondary}
                    onClick={() => simulateLoading('secondary')}
                  >
                    {loadingStates.secondary ? 'Loading...' : 'Load'}
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">Ghost Variant</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Default</p>
                  <Button variant="ghost">Ghost</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Hover</p>
                  <Button variant="ghost">Hover Me</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Active/Pressed</p>
                  <Button variant="ghost">Click Me</Button>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Loading</p>
                  <Button
                    variant="ghost"
                    loading={loadingStates.ghost}
                    onClick={() => simulateLoading('ghost')}
                  >
                    {loadingStates.ghost ? 'Loading...' : 'Load'}
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/50 rounded-lg border border-border">
              <h4 className="mb-2">Ripple Implementation Note</h4>
              <p className="text-sm text-muted-foreground">
                Buttons use a functional state updater pattern for ripple effects. Click any
                button to see the ripple animation in action. The ripple creates a visual
                feedback on press with proper cleanup.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-card border border-border rounded-xl p-6">
          <h2 className="mb-6">Logo Animation Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-destructive rounded-full" />
                <h4>Avoid - Overcrowded</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Multiple competing animations create visual noise and distraction
              </p>
              <div className="relative flex items-center justify-center h-32 bg-background rounded-lg">
                <div className="absolute inset-0 bg-primary/20 blur-2xl animate-pulse" />
                <div className="relative w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center animate-spin" style={{ animationDuration: '3s' }}>
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>❌ Pulsing glow background</p>
                <p>❌ Rotating border ring</p>
                <p>❌ 3D flip effect</p>
                <p>❌ Floating bounce arrows</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <h4>Recommended - Subtle</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Single breathing animation on mount, then static for clarity
              </p>
              <div className="flex items-center justify-center h-32 bg-background rounded-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center animate-breathe">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>✓ Subtle scale pulse (breathe effect)</p>
                <p>✓ Clean gradient background</p>
                <p>✓ No competing motion</p>
                <p>✓ Maintains brand identity</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-card border border-border rounded-xl p-6">
          <h2 className="mb-6">Brand Wordmark Typography</h2>
          <div className="space-y-4">
            {[
              { label: 'Current - Too thin', weight: 400, size: '15px', tracking: '0', recommended: false },
              { label: 'Option 2 - Medium weight', weight: 500, size: '15px', tracking: '0', recommended: false },
              { label: 'Option 3 - Semibold', weight: 600, size: '15px', tracking: '0', recommended: false },
              { label: 'Recommended', weight: 500, size: '15px', tracking: '-0.01em', recommended: true },
              { label: 'Option 5 - All caps', weight: 600, size: '14px', tracking: '0.05em', recommended: false, transform: 'uppercase' },
            ].map((option, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-lg ${
                  option.recommended
                    ? 'bg-primary/10 border-2 border-primary'
                    : 'bg-background border border-border'
                }`}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span
                  style={{
                    fontWeight: option.weight,
                    fontSize: option.size,
                    letterSpacing: option.tracking,
                    textTransform: option.transform as any,
                  }}
                >
                  Resume Analyzer
                </span>
                <div className="ml-auto flex items-center gap-2">
                  {option.recommended ? (
                    <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded">
                      Recommended
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">{option.label}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-card border border-border rounded-xl p-6">
          <h2 className="mb-6">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="w-full h-20 bg-[#6366f1] rounded-lg" />
              <p className="text-sm">Primary</p>
              <p className="text-xs text-muted-foreground">#6366f1</p>
            </div>
            <div className="space-y-2">
              <div className="w-full h-20 bg-[#0b1220] rounded-lg border border-border" />
              <p className="text-sm">Background</p>
              <p className="text-xs text-muted-foreground">#0b1220</p>
            </div>
            <div className="space-y-2">
              <div className="w-full h-20 bg-[#1f2937] rounded-lg border border-border" />
              <p className="text-sm">Card</p>
              <p className="text-xs text-muted-foreground">#1f2937</p>
            </div>
            <div className="space-y-2">
              <div className="w-full h-20 bg-[#0f172a] rounded-lg border border-border" />
              <p className="text-sm">Sidebar</p>
              <p className="text-xs text-muted-foreground">#0f172a</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
