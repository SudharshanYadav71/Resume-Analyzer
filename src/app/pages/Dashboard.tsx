import { useEffect } from 'react';
import { Layout } from '../components/Layout';
import {
  AlertTriangle, CheckCircle2, TrendingUp, FileText, Upload,
  Target, Award, Eye, RefreshCw, Zap, Brain, BarChart2, Star
} from 'lucide-react';
import { Button } from '../components/Button';
import { useUser } from '../contexts/UserContext';
import { useResume } from '../contexts/ResumeContext';
import { useNavigate } from 'react-router';

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1,2,3,4].map(i => (
          <div key={i} className="bg-card border border-border rounded-xl p-6">
            <div className="h-8 bg-muted rounded w-20 mb-2 shimmer" />
            <div className="h-4 bg-muted rounded w-32 shimmer" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="h-40 bg-muted rounded-full mx-auto mb-4 w-40 shimmer" />
        </div>
        <div className="bg-card border border-border rounded-xl p-6 col-span-2">
          <div className="space-y-3">
            {[1,2,3,4].map(i => <div key={i} className="h-8 bg-muted rounded shimmer" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreRing({ score, size = 140 }: { score: number; size?: number }) {
  const r = size / 2 - 12;
  const circ = 2 * Math.PI * r;
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : '#ef4444';
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size/2} cy={size/2} r={r} stroke="currentColor" strokeWidth="10" fill="none" className="text-muted" />
        <circle
          cx={size/2} cy={size/2} r={r}
          stroke={color} strokeWidth="10" fill="none"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - score / 100)}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl font-bold" style={{ color }}>{score}</div>
          <div className="text-xs text-muted-foreground">/ 100</div>
        </div>
      </div>
    </div>
  );
}

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1 text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export function Dashboard() {
  const { user } = useUser();
  const { latestResume, resumeHistory, fetchHistory, historyLoaded, downloadReport, downloadResume } = useResume();
  const navigate = useNavigate();

  const firstName = user?.name?.split(' ')[0] || 'there';

  useEffect(() => {
    if (!historyLoaded) fetchHistory();
  }, []);

  if (!historyLoaded) {
    return (
      <Layout title="Overview" actions="dashboard">
        <LoadingSkeleton />
      </Layout>
    );
  }

  // No resume uploaded yet
  if (!latestResume) {
    return (
      <Layout title="Overview" actions="dashboard">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-primary/20">
              <FileText className="w-12 h-12 text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="mb-3">No resume analyzed yet</h2>
            <p className="text-muted-foreground mb-6">
              Upload your resume to get AI-powered ATS analysis with precision, recall, and F1 scoring.
            </p>
            <Button variant="primary" onClick={() => navigate('/upload')}>
              <Upload className="w-5 h-5" />
              Upload Your Resume
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const analysis = latestResume.analysis;
  const score = latestResume.atsScore;
  const precision = analysis.precision ?? 0;
  const recall = analysis.recall ?? 0;
  const f1Score = analysis.f1Score ?? 0;
  const accuracy = analysis.accuracy ?? 0;
  const rating = analysis.rating;
  const categoryScores = analysis.categoryScores;

  const ratingColor = rating === 'Excellent' ? 'text-green-400 bg-green-400/10 border-green-400/30'
    : rating === 'Good' ? 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'
    : rating === 'Average' ? 'text-orange-400 bg-orange-400/10 border-orange-400/30'
    : 'text-destructive bg-destructive/10 border-destructive/30';

  const scoreLabel = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs Work';
  const sectionEntries = analysis.sections
    ? Object.entries(analysis.sections) as [string, { score: number; feedback: string }][]
    : [];

  return (
    <Layout
      title="Overview"
      actions="dashboard"
      onDownload={() => downloadReport(latestResume)}
    >
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-primary/20 via-purple-600/15 to-primary/5 border border-primary/30 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2>Welcome back, {firstName}! 👋</h2>
                {rating && (
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold flex items-center gap-1 ${ratingColor}`}>
                    <Star className="w-3 h-3" />{rating}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground text-sm">
                Showing analysis for <span className="text-foreground font-medium">{latestResume.fileName}</span>
                &nbsp;·&nbsp;
                {new Date(latestResume.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              {analysis.ratingReason && (
                <p className="text-xs text-muted-foreground mt-1 italic">{analysis.ratingReason}</p>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => navigate('/ats-score')}>
                <BarChart2 className="w-4 h-4" /> Full Report
              </Button>
              <Button variant="primary" onClick={() => navigate('/upload')}>
                <Upload className="w-4 h-4" /> New Resume
              </Button>
            </div>
          </div>
        </div>

        {/* AI Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'ATS Score', value: score, icon: Target, color: 'text-primary', bg: 'bg-primary/10' },
            { label: 'Accuracy', value: accuracy, icon: Brain, color: 'text-purple-400', bg: 'bg-purple-400/10' },
            { label: 'Precision', value: precision, icon: Zap, color: 'text-blue-400', bg: 'bg-blue-400/10' },
            { label: 'F1 Score', value: f1Score, icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} strokeWidth={1.5} />
                </div>
                <span className={`text-xs font-medium ${color}`}>{value}%</span>
              </div>
              <p className={`text-3xl font-bold ${color} mb-1`}>{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* Score Ring + Section Breakdown + Quick Fixes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Score Ring */}
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6 flex flex-col items-center justify-center">
            <h3 className="mb-6 text-center">ATS Score</h3>
            <ScoreRing score={score} />
            <p className={`mt-4 font-semibold ${score >= 80 ? 'text-green-400' : score >= 60 ? 'text-yellow-400' : 'text-destructive'}`}>
              {scoreLabel}
            </p>
            <p className="text-xs text-muted-foreground mt-1 text-center">{analysis.detectedRole || 'Resume analyzed'}</p>
          </div>

          {/* Precision/Recall/F1 breakdown */}
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-5 flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" strokeWidth={1.5} />
              AI Metrics
            </h3>
            <div className="space-y-4">
              <MetricBar label="Accuracy" value={accuracy} color="#a855f7" />
              <MetricBar label="Precision" value={precision} color="#60a5fa" />
              <MetricBar label="Recall" value={recall} color="#f59e0b" />
              <MetricBar label="F1 Score" value={f1Score} color="#eab308" />
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Precision = relevant skills listed correctly &nbsp;|&nbsp; Recall = industry keywords covered &nbsp;|&nbsp; F1 = balanced score
            </p>
          </div>

          {/* Quick Fixes */}
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Quick Fixes
            </h3>
            <div className="space-y-2">
              {(analysis.quickFixes || []).slice(0, 4).map((fix, i) => (
                <div key={i} className="flex items-start gap-2 p-2 bg-destructive/5 border border-destructive/10 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <p className="text-xs">{fix}</p>
                </div>
              ))}
              {(analysis.quickFixes || []).length === 0 && (
                <div className="flex items-start gap-2 p-2 bg-green-500/5 border border-green-500/10 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs">Great job! No critical issues found.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Category Scores — Weighted ATS Breakdown */}
        {categoryScores && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-5 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Weighted ATS Category Scores
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {[
                { label: 'Keyword Match', value: categoryScores.keywordMatch, weight: '40%', color: '#a855f7' },
                { label: 'Formatting & Parsing', value: categoryScores.formatting, weight: '20%', color: '#60a5fa' },
                { label: 'Work Experience', value: categoryScores.workExperience, weight: '20%', color: '#34d399' },
                { label: 'Skills Alignment', value: categoryScores.skillsAlignment, weight: '10%', color: '#f59e0b' },
                { label: 'Summary & Branding', value: categoryScores.summaryBranding, weight: '5%', color: '#fb923c' },
                { label: 'Education Match', value: categoryScores.educationMatch, weight: '5%', color: '#e879f9' },
              ].map(({ label, value, weight, color }) => (
                <div key={label} className="p-4 bg-muted/20 border border-border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-xs text-muted-foreground">Weight: {weight}</p>
                    </div>
                    <span className="text-xl font-bold" style={{ color }}>{value}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${value}%`, backgroundColor: color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Missing Skills */}
        {(analysis.missing || []).length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400" strokeWidth={1.5} />
              Missing Critical Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {(analysis.missing || []).map((skill: string) => (
                <span key={skill} className="px-3 py-1.5 bg-destructive/10 text-destructive border border-destructive/20 rounded-full text-sm flex items-center gap-1">
                  <span className="text-lg leading-none">+</span> {skill}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">Add these skills to your resume to improve your ATS score.</p>
          </div>
        )}

        {/* Section Scores */}
        {sectionEntries.length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-5 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Section Breakdown
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sectionEntries.map(([key, val]) => (
                <div key={key} className="p-4 bg-muted/30 rounded-lg border border-border">
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="capitalize font-medium">{key}</span>
                    <span className={`${val.score >= 80 ? 'text-green-400' : val.score >= 60 ? 'text-yellow-400' : 'text-destructive'}`}>{val.score}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-2">
                    <div
                      className={`h-full rounded-full ${val.score >= 80 ? 'bg-green-500' : val.score >= 60 ? 'bg-yellow-400' : 'bg-destructive'}`}
                      style={{ width: `${val.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">{val.feedback}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Keywords found */}
        {(analysis.keywords || []).length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" strokeWidth={1.5} />
              Keywords Found in Resume
            </h3>
            <div className="flex flex-wrap gap-2">
              {(analysis.keywords || []).map((kw: string) => (
                <span key={kw} className="px-3 py-1.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Summary + Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary" strokeWidth={1.5} />
              AI Summary
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {analysis.summary || 'No summary available.'}
            </p>
            {(analysis.topStrengths || []).length > 0 && (
              <div className="mt-4 space-y-1">
                {(analysis.topStrengths || []).map((s: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                    <span className="text-muted-foreground">{s}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="primary" onClick={() => navigate('/ats-score')} className="w-full justify-center gap-2">
                <Target className="w-4 h-4" /> View Full ATS Report
              </Button>
              <Button variant="secondary" onClick={() => navigate('/rewriter')} className="w-full justify-center gap-2">
                <RefreshCw className="w-4 h-4" /> AI Resume Rewriter
              </Button>
              <Button variant="secondary" onClick={() => navigate('/jd-match')} className="w-full justify-center gap-2">
                <Zap className="w-4 h-4" /> JD Match Analysis
              </Button>
              <Button variant="secondary" onClick={() => navigate('/cover-letter')} className="w-full justify-center gap-2">
                <FileText className="w-4 h-4" /> Generate Cover Letter
              </Button>
            </div>
          </div>
        </div>

        {/* History */}
        {resumeHistory.length > 1 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4">Upload History</h3>
            <div className="space-y-2">
              {resumeHistory.slice(0, 5).map((r) => (
                <div key={r.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-accent transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{
                      backgroundColor: r.atsScore >= 80 ? '#22c55e' : r.atsScore >= 60 ? '#eab308' : '#ef4444'
                    }} />
                    <span className="text-sm">{r.fileName}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(r.uploadDate).toLocaleDateString()}
                    </span>
                  </div>
                  <span className={`text-sm font-medium ${r.atsScore >= 80 ? 'text-green-400' : r.atsScore >= 60 ? 'text-yellow-400' : 'text-destructive'}`}>
                    {r.atsScore}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
