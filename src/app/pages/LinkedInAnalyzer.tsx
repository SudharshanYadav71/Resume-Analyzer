import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { useResume } from '../contexts/ResumeContext';
import { Linkedin, Search, CheckCircle2, AlertTriangle, XCircle, Star, Users, Copy, Check, ArrowRight, Lightbulb } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

function ScoreRing({ score, label }: { score: number; label: string }) {
  const size = 110; const r = size / 2 - 10; const circ = 2 * Math.PI * r;
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : score >= 40 ? '#f97316' : '#ef4444';
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle cx={size/2} cy={size/2} r={r} stroke="currentColor" strokeWidth="8" fill="none" className="text-muted" />
          <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth="8" fill="none"
            strokeDasharray={circ} strokeDashoffset={circ * (1 - score / 100)}
            strokeLinecap="round" className="transition-all duration-1000" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-2xl font-bold" style={{ color }}>{score}</span>
          <span className="text-[10px] text-muted-foreground">/100</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground font-medium text-center">{label}</p>
    </div>
  );
}

const priColor: Record<string, string> = {
  high: 'text-destructive bg-destructive/10 border-destructive/20',
  medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  low: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
};

export function LinkedInAnalyzer() {
  const { latestResume } = useResume();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');

  const analyze = async () => {
    if (!url.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const resp = await fetch(`${API_BASE}/api/linkedin-analyze`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include',
        body: JSON.stringify({ linkedinUrl: url.trim(), resumeId: latestResume?.id }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.message || 'Analysis failed');
      setResult(data);
    } catch (e: any) { setError(e.message); } finally { setLoading(false); }
  };

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(''), 2000);
  };

  return (
    <Layout title="LinkedIn Analyzer">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Linkedin className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="font-semibold">LinkedIn Profile Analyzer</h2>
              <p className="text-sm text-muted-foreground">AI-powered profile optimization for recruiter visibility</p>
            </div>
          </div>
          <div className="flex gap-3">
            <input id="linkedin-url" type="url" value={url} onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && analyze()}
              placeholder="https://linkedin.com/in/your-profile"
              className="flex-1 px-4 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
            <Button variant="primary" onClick={analyze} disabled={loading || !url.trim()}>
              {loading ? <span className="animate-spin">⟳</span> : <Search className="w-4 h-4" />}
              {loading ? 'Analyzing...' : 'Analyze'}
            </Button>
          </div>
          {latestResume && <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" />Using <span className="text-foreground ml-0.5">{latestResume.fileName}</span> for consistency check</p>}
          {error && <p className="text-destructive text-sm mt-2 flex items-center gap-1"><XCircle className="w-4 h-4" />{error}</p>}
        </div>

        {result && (<>
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="font-semibold mb-5">Profile Scores</h3>
            <div className="flex justify-around flex-wrap gap-6">
              <ScoreRing score={result.profileScore} label="Profile Score" />
              <ScoreRing score={result.consistencyScore} label="Resume Match" />
              <ScoreRing score={result.summaryAnalysis?.score || 0} label="About Section" />
            </div>
            <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">{result.overallRecommendation}</p>
            </div>
          </div>

          {result.headlineAnalysis && (
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><Star className="w-4 h-4 text-yellow-400" />Headline Optimizer</h3>
              <div className="space-y-2">
                <div className="p-3 bg-destructive/5 border border-destructive/15 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Current</p>
                  <p className="text-sm">{result.headlineAnalysis.current}</p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground px-1"><ArrowRight className="w-4 h-4" /></div>
                <div className="p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs text-green-400">Optimized</p>
                    <button onClick={() => copy(result.headlineAnalysis.suggested, 'hl')} className="p-1 hover:bg-accent rounded">
                      {copied === 'hl' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
                    </button>
                  </div>
                  <p className="text-sm font-medium">{result.headlineAnalysis.suggested}</p>
                  <p className="text-xs text-muted-foreground mt-1">{result.headlineAnalysis.reason}</p>
                </div>
              </div>
            </div>
          )}

          {result.summaryAnalysis && (
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold mb-3">About Section Rewrite</h3>
              <p className="text-sm text-muted-foreground mb-3">{result.summaryAnalysis.feedback}</p>
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg relative">
                <button onClick={() => copy(result.summaryAnalysis.optimized, 'ab')} className="absolute top-3 right-3 p-1 hover:bg-accent rounded">
                  {copied === 'ab' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
                </button>
                <p className="text-sm leading-relaxed pr-6">{result.summaryAnalysis.optimized}</p>
              </div>
            </div>
          )}

          {(result.profileGaps || []).length > 0 && (
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-yellow-400" />Profile Gaps</h3>
              <div className="space-y-3">
                {result.profileGaps.map((g: any, i: number) => (
                  <div key={i} className={`p-4 rounded-lg border ${priColor[g.priority] || priColor.low}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{g.section}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded capitalize opacity-70 border">{g.priority}</span>
                    </div>
                    <p className="text-xs opacity-80 mb-1">{g.issue}</p>
                    <p className="text-xs font-medium">✅ {g.fix}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(result.keywordsToAdd || []).length > 0 && (
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-primary" />Keywords to Add</h3>
                <div className="flex flex-wrap gap-2">
                  {result.keywordsToAdd.map((kw: string) => (
                    <span key={kw} className="px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs">{kw}</span>
                  ))}
                </div>
              </div>
            )}
            {(result.recruiterTips || []).length > 0 && (
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Users className="w-4 h-4 text-primary" />Recruiter Tips</h3>
                <ol className="space-y-2">
                  {result.recruiterTips.map((tip: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-primary font-bold text-xs mt-0.5 flex-shrink-0">{i + 1}.</span>
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {(result.resumeVsLinkedIn || []).length > 0 && (
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
              <h3 className="font-semibold text-sm mb-4">Resume ↔ LinkedIn Consistency</h3>
              <div className="space-y-2">
                {result.resumeVsLinkedIn.map((item: any, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg border border-border text-sm">
                    {item.aligned ? <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />}
                    <span className="font-medium w-28 flex-shrink-0 text-xs">{item.field}</span>
                    <span className="text-muted-foreground text-xs">{item.linkedinNote}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>)}
      </div>
    </Layout>
  );
}
