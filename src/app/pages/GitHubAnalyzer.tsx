import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { useResume } from '../contexts/ResumeContext';
import { Github, Search, CheckCircle2, XCircle, AlertTriangle, Code, Star, Lightbulb, BookOpen } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1 text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span style={{ color }}>{value}/100</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

const priColor: Record<string, string> = {
  high: 'text-destructive bg-destructive/10 border-destructive/20',
  medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  low: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
};
const relColor: Record<string, string> = { high: 'text-green-400', medium: 'text-yellow-400', low: 'text-muted-foreground' };

export function GitHubAnalyzer() {
  const { latestResume } = useResume();
  const [githubUrl, setGithubUrl] = useState('');
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const analyze = async () => {
    if (!githubUrl.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const resp = await fetch(`${API_BASE}/api/github-analyze`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include',
        body: JSON.stringify({ githubUrl: githubUrl.trim(), resumeId: latestResume?.id, jobDescription: jd }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.message || 'Analysis failed');
      setResult(data);
    } catch (e: any) { setError(e.message); } finally { setLoading(false); }
  };

  return (
    <Layout title="GitHub Analyzer">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Github className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h2 className="font-semibold">GitHub Portfolio Analyzer</h2>
              <p className="text-sm text-muted-foreground">Scan your public repos and get recruiter-ready insights</p>
            </div>
          </div>
          <div className="space-y-3">
            <input id="github-url" type="url" value={githubUrl} onChange={e => setGithubUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && analyze()}
              placeholder="https://github.com/your-username"
              className="w-full px-4 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
            <textarea id="github-jd" value={jd} onChange={e => setJd(e.target.value)}
              placeholder="Paste a job description (optional) for targeted repo relevance analysis..."
              className="w-full h-24 px-4 py-2.5 bg-background border border-border rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
            <div className="flex items-center gap-3">
              <Button variant="primary" onClick={analyze} disabled={loading || !githubUrl.trim()}>
                {loading ? <span className="animate-spin">⟳</span> : <Search className="w-4 h-4" />}
                {loading ? 'Analyzing repos...' : 'Analyze Profile'}
              </Button>
              {latestResume && <p className="text-xs text-muted-foreground flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" />{latestResume.fileName}</p>}
            </div>
            {error && <p className="text-destructive text-sm flex items-center gap-1"><XCircle className="w-4 h-4" />{error}</p>}
          </div>
        </div>

        {result && (<>
          {/* Scores */}
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">GitHub Profile Strength</h3>
              <div className="flex items-center gap-2">
                <span className={`text-3xl font-bold ${result.githubScore >= 70 ? 'text-green-400' : result.githubScore >= 50 ? 'text-yellow-400' : 'text-destructive'}`}>{result.githubScore}</span>
                <span className="text-muted-foreground text-sm">/100</span>
              </div>
            </div>
            <div className="space-y-3">
              <ScoreBar label="Portfolio Score" value={result.githubScore} color="#a855f7" />
              <ScoreBar label="README Quality" value={result.readmeScore} color="#60a5fa" />
            </div>
            <p className="text-sm text-muted-foreground mt-4 p-3 bg-muted/20 rounded-lg border border-border">{result.overallRecommendation}</p>
          </div>

          {/* Tech Stack + Detected Role */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Code className="w-4 h-4 text-primary" />Detected Tech Stack</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {(result.detectedTechStack || []).map((t: string) => (
                  <span key={t} className="px-2.5 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full text-xs">{t}</span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Detected Role: <span className="text-foreground font-medium">{result.detectedRole}</span></p>
            </div>
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-yellow-400" />Missing From Resume</h3>
              <div className="flex flex-wrap gap-2">
                {(result.missingFromResume || []).map((s: string) => (
                  <span key={s} className="px-2.5 py-1 bg-destructive/10 text-destructive border border-destructive/20 rounded-full text-xs">+ {s}</span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">These skills are visible in GitHub but absent from your resume</p>
            </div>
          </div>

          {/* Top Projects */}
          {(result.topProjects || []).length > 0 && (
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><Star className="w-4 h-4 text-yellow-400" />Top Projects</h3>
              <div className="space-y-3">
                {result.topProjects.map((p: any, i: number) => (
                  <div key={i} className="p-4 bg-muted/20 border border-border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Github className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{p.name}</span>
                      <span className={`text-xs font-medium ml-auto ${relColor[p.relevance] || relColor.low}`}>{p.relevance} relevance</span>
                    </div>
                    <p className="text-xs text-green-400 mb-1">✅ {p.strength}</p>
                    <p className="text-xs text-yellow-400">💡 {p.improvement}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Profile Weaknesses */}
          {(result.profileWeaknesses || []).length > 0 && (
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-yellow-400" />Profile Weaknesses</h3>
              <div className="space-y-3">
                {result.profileWeaknesses.map((w: any, i: number) => (
                  <div key={i} className={`p-4 rounded-lg border ${priColor[w.priority] || priColor.low}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{w.issue}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded border capitalize opacity-70 ml-auto">{w.priority}</span>
                    </div>
                    <p className="text-xs font-medium">✅ {w.fix}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Portfolio Tips + Resume Sync */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(result.portfolioTips || []).length > 0 && (
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-primary" />Portfolio Tips</h3>
                <ol className="space-y-2">
                  {result.portfolioTips.map((tip: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-primary font-bold text-xs mt-0.5 flex-shrink-0">{i + 1}.</span>
                      <span className="text-muted-foreground text-xs">{tip}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {(result.resumeGithubSync || []).length > 0 && (
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><BookOpen className="w-4 h-4 text-primary" />Resume ↔ GitHub Sync</h3>
                <div className="space-y-2">
                  {result.resumeGithubSync.map((s: any, i: number) => (
                    <div key={i} className="flex items-center gap-3 p-2 bg-muted/20 rounded border border-border text-xs">
                      <span className="font-medium w-24 flex-shrink-0">{s.skill}</span>
                      <span className={s.inResume ? 'text-green-400' : 'text-muted-foreground'}>Resume: {s.inResume ? '✅' : '❌'}</span>
                      <span className={s.inGithub ? 'text-purple-400' : 'text-muted-foreground'}>GitHub: {s.inGithub ? '✅' : '❌'}</span>
                    </div>
                  ))}
                </div>
                {result.bioSuggestion && (
                  <div className="mt-3 p-3 bg-primary/5 border border-primary/20 rounded">
                    <p className="text-xs text-muted-foreground mb-1">Suggested Bio:</p>
                    <p className="text-xs">{result.bioSuggestion}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </>)}
      </div>
    </Layout>
  );
}
