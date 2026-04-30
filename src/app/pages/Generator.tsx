import { Layout } from '../components/Layout';
import { Wand2 } from 'lucide-react';

export function Generator() {
  return (
    <Layout title="Resume Generator">
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Wand2 className="w-12 h-12 text-primary" />
          </div>

          <h2 className="mb-3">Resume Generator</h2>

          <p className="text-muted-foreground">
            AI-powered resume generation coming soon. Create professional resumes from scratch with intelligent suggestions.
          </p>
        </div>
      </div>
    </Layout>
  );
}
