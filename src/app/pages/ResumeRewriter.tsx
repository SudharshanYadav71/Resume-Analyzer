import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Wand2, CheckCircle2, Copy, ArrowRight, Sparkles, FileText, Download, ArrowDown } from 'lucide-react';
import { Button } from '../components/Button';
import { useResume } from '../contexts/ResumeContext';
import { rewriteResume, type RewriteSuggestion } from '../lib/api';

export function ResumeRewriter() {
  const { latestResume } = useResume();
  const [selectedSuggestions, setSelectedSuggestions] = useState<Set<string>>(new Set());
  const [processing, setProcessing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [suggestions, setSuggestions] = useState<RewriteSuggestion[]>([]);
  const [beforeScore, setBeforeScore] = useState(0);
  const [afterScore, setAfterScore] = useState(0);
  const [hasResults, setHasResults] = useState(false);

  const handleAnalyze = async () => {
    if (!latestResume) return;
    setLoading(true);
    setError('');
    try {
      const result = await rewriteResume({
        resumeId: latestResume.id,
        jobDescription: jobDescription || undefined,
      });
      setSuggestions(result.suggestions || []);
      setBeforeScore(result.beforeScore || latestResume.atsScore);
      setAfterScore(result.afterScore || 0);
      setHasResults(true);
      setSelectedSuggestions(new Set());
    } catch (err: any) {
      setError(err.message || 'Failed to get rewrite suggestions');
    } finally {
      setLoading(false);
    }
  };

  const toggleSuggestion = (id: string) => {
    const next = new Set(selectedSuggestions);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedSuggestions(next);
  };

  const selectAll = () => setSelectedSuggestions(new Set(suggestions.map((s) => s.id)));
  const deselectAll = () => setSelectedSuggestions(new Set());

  const applySelected = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      const improvement = selectedSuggestions.size * 3;
      const newScore = Math.min(100, beforeScore + improvement);
      setAfterScore(newScore);
    }, 1000);
  };

  const copyImproved = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const downloadImproved = () => {
    const lines = suggestions
      .filter((s) => selectedSuggestions.has(s.id))
      .map((s) => `[${s.section}]\nOriginal: ${s.original}\nImproved: ${s.improved}\nWhy: ${s.reason}\n`);
    const blob = new Blob([`RESUME IMPROVEMENTS\n${'='.repeat(50)}\n\n${lines.join('\n')}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'resume-improvements.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'low': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  // No resume uploaded
  if (!latestResume) {
    return (
      <Layout title="AI Resume Rewriter">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center max-w-md">
            <Wand2 className="w-16 h-16 text-primary mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="mb-3">Upload a Resume First</h2>
            <p className="text-muted-foreground mb-6">
              Upload and analyze your resume to get AI-powered rewrite suggestions.
            </p>
            <Button variant="primary" onClick={() => window.location.href = '/upload'}>
              Upload Resume
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="AI Resume Rewriter">
      <div className="space-y-6">

        {/* Intro / Trigger Card */}
        {!hasResults && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-8">
            <div className="flex items-center gap-3 mb-4">
              <Wand2 className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <div>
                <h2>AI-Powered Resume Optimization</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Using resume: <span className="text-foreground font-medium">{latestResume.fileName}</span>
                </p>
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-sm mb-2">Target Job Description (optional — improves suggestions)</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste a job description to get role-specific suggestions..."
                className="w-full h-28 px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none"
              />
            </div>

            {error && (
              <div className="p-3 mb-4 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">{error}</div>
            )}

            <Button variant="primary" onClick={handleAnalyze} loading={loading} className="gap-2">
              <Sparkles className="w-5 h-5" />
              {loading ? 'AI is analyzing...' : 'Get AI Suggestions'}
            </Button>
          </div>
        )}

        {/* Score Comparison */}
        {hasResults && afterScore > 0 && (
          <div className="bg-gradient-to-r from-green-500/15 to-primary/15 border border-green-500/30 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="mb-1">ATS Score Projection</h3>
                <p className="text-sm text-muted-foreground">
                  Estimated improvement: <span className="text-green-400 font-bold">+{afterScore - beforeScore} points</span>
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Before</p>
                  <p className="text-3xl text-muted-foreground">{beforeScore}%</p>
                </div>
                <ArrowRight className="w-8 h-8 text-green-400" strokeWidth={1.5} />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">After</p>
                  <p className="text-3xl text-green-400 font-bold">{afterScore}%</p>
                </div>
              </div>
              <Button variant="primary" onClick={downloadImproved} disabled={selectedSuggestions.size === 0} className="gap-2">
                <Download className="w-4 h-4" /> Download Improvements
              </Button>
            </div>
          </div>
        )}

        {/* Results Header */}
        {hasResults && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Wand2 className="w-8 h-8 text-primary" strokeWidth={1.5} />
                <div>
                  <h2>AI Suggestions</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {suggestions.length} improvements found · {selectedSuggestions.size} selected
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={deselectAll} disabled={selectedSuggestions.size === 0}>Clear</Button>
                <Button variant="secondary" onClick={selectAll}>Select All</Button>
                <Button variant="primary" onClick={applySelected} disabled={selectedSuggestions.size === 0} loading={processing}>
                  Apply ({selectedSuggestions.size})
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Impact Summary */}
        {hasResults && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['high', 'medium', 'low'] as const).map((level) => {
              const count = suggestions.filter((s) => s.impact === level).length;
              const colors = { high: '#22c55e', medium: '#eab308', low: '#60a5fa' };
              return (
                <div key={level} className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground capitalize mb-1">{level} Impact</p>
                      <p className="text-3xl font-bold" style={{ color: colors[level] }}>{count}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${colors[level]}1a` }}>
                      <Sparkles className="w-6 h-6" style={{ color: colors[level] }} strokeWidth={1.5} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Suggestions List */}
        {hasResults && (
          <div className="space-y-4">
            {suggestions.map((suggestion) => {
              const isSelected = selectedSuggestions.has(suggestion.id);
              return (
                <div
                  key={suggestion.id}
                  className={`bg-card border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6 transition-all ${
                    isSelected ? 'border-primary ring-1 ring-primary/30' : 'border-border'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSuggestion(suggestion.id)}
                      className="mt-1 w-5 h-5 rounded border-border text-primary focus:ring-2 focus:ring-primary cursor-pointer accent-[hsl(var(--primary))]"
                    />
                    <div className="flex-1 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <FileText className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                            <h4>{suggestion.section}</h4>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded border ${getImpactColor(suggestion.impact)}`}>
                            {suggestion.impact.toUpperCase()} IMPACT
                          </span>
                        </div>
                        <Button variant="ghost" onClick={() => copyImproved(suggestion.improved)} className="gap-1 text-sm">
                          <Copy className="w-4 h-4" /> Copy
                        </Button>
                      </div>

                      <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                        <p className="text-xs text-destructive mb-1.5 font-medium">ORIGINAL</p>
                        <p className="text-sm opacity-80">{suggestion.original}</p>
                      </div>

                      <div className="flex items-center justify-center">
                        <ArrowDown className="w-5 h-5 text-primary" strokeWidth={1.5} />
                      </div>

                      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                        <p className="text-xs text-primary mb-1.5 font-medium">IMPROVED</p>
                        <p className="text-sm">{suggestion.improved}</p>
                      </div>

                      <div className="flex items-start gap-2 p-3 bg-accent/50 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">WHY THIS WORKS</p>
                          <p className="text-sm">{suggestion.reason}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Action */}
        {hasResults && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h4 className="mb-1">Ready to apply changes?</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedSuggestions.size} improvement{selectedSuggestions.size !== 1 ? 's' : ''} selected
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={() => window.location.href = '/ats-score'}>
                  View ATS Score
                </Button>
                <Button variant="primary" onClick={applySelected} disabled={selectedSuggestions.size === 0} loading={processing} className="gap-2">
                  <Download className="w-4 h-4" /> Apply & Download
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
