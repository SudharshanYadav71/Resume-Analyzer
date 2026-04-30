import { Layout } from '../components/Layout';
import { ThemeToggle } from '../components/ThemeToggle';

export function Settings() {
  return (
    <Layout title="Settings">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <h3 className="mb-4">Appearance</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-3">Theme</label>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Icon Only</p>
                  <ThemeToggle variant="icon-only" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Pill Toggle</p>
                  <ThemeToggle variant="pill" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Dropdown</p>
                  <ThemeToggle variant="dropdown" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <h3 className="mb-4">Notifications</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span>Email notifications</span>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </label>
            <label className="flex items-center justify-between">
              <span>Analysis complete alerts</span>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </label>
            <label className="flex items-center justify-between">
              <span>Product updates</span>
              <input type="checkbox" className="w-5 h-5" />
            </label>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <h3 className="mb-4">Account</h3>
          <div className="space-y-4">
            <button className="text-destructive hover:underline">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
