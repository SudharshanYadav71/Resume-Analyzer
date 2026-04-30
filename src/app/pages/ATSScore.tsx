import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../components/Layout';
import {
  CheckCircle2, XCircle, AlertTriangle, TrendingUp, FileText,
  Upload, Zap, Brain, Target, BarChart2, Activity
} from 'lucide-react';
import { Button } from '../components/Button';
import { useResume } from '../contexts/ResumeContext';

function ScoreGauge({ score }: { score: number }) {
  const size = 200;
  const r = 80;
  const circ = 2 * Math.PI * r;
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : '#ef4444';
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs Work';

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle cx={size/2} cy={size/2} r={r} stroke="currentColor" strokeWidth="14" fill="none" className="text-muted" />
          <circle
            cx={size/2} cy={size/2} r={r}
            stroke={color} strokeWidth="14" fill="none"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - score / 100)}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-5xl font-bold" style={{ color }}>{score}</span>
          <span className="text-sm text-muted-foreground">/ 100</span>
        </div>
      </div>
      <span className="mt-2 text-sm font-semibold" style={{ color }}>{label}</span>
    </div>
  );
}

function MetricCard({ label, value, description, icon: Icon, color }: {
  label: string; value: number; description: string;
  icon: React.ComponentType<any>; color: string;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}1a` }}>
          <Icon className="w-5 h-5" style={{ color }} strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="flex items-end gap-2 mb-2">
        <span className="text-4xl font-bold" style={{ color }}>{value}</span>
        <span className="text-muted-foreground mb-1">/100</span>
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

export function ATSScore() {
  const navigate = useNavigate();
  const { latestResume, fetchHistory, historyLoaded, downloadReport } = useResume();

  useEffect(() => {
    if (!historyLoaded) fetchHistory();
  }, []);

  // Loading state
  if (!historyLoaded) {
    return (
      <Layout title="ATS Score Analysis">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h2 className="mb-2">Loading Analysis...</h2>
            <p className="text-muted-foreground">Fetching your resume data</p>
          </div>
        </div>
      </Layout>
    );
  }

  // No resume uploaded yet
  if (!latestResume) {
    return (
      <Layout title="ATS Score Analysis">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-primary/20">
              <FileText className="w-12 h-12 text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="mb-3">No Resume Analyzed Yet</h2>
            <p className="text-muted-foreground mb-6">
              Upload your resume to get a detailed ATS score with precision, recall, and F1 metrics.
            </p>
            <Button variant="primary" onClick={() => navigate('/upload')}>
              <Upload className="w-5 h-5" />
              Upload Resume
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
  const sectionEntries = analysis.sections
    ? Object.entries(analysis.sections) as [string, { score: number; feedback: string }][]
    : [];

  const getStatusColor = (s: number) =>
    s >= 80 ? 'text-green-500 bg-green-500/10 border-green-500/20'
    : s >= 60 ? 'text-blue-400 bg-blue-400/10 border-blue-400/20'
    : s >= 40 ? 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
    : 'text-destructive bg-destructive/10 border-destructive/20';

  const getStatusIcon = (s: number) =>
    s >= 80 ? <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
    : s >= 60 ? <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
    : s >= 40 ? <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
    : <XCircle className="w-5 h-5" strokeWidth={1.5} />;

  return (
    <Layout title="ATS Score Analysis">
      <div className="space-y-6">

        {/* Top Summary Card */}
        <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <ScoreGauge score={score} />

            <div className="flex-1 space-y-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  <h2>Overall ATS Score</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Analyzed: <span className="text-foreground font-medium">{latestResume.fileName}</span>
                  &nbsp;·&nbsp;
                  {new Date(latestResume.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
                {analysis.detectedRole && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Detected role: <span className="text-primary font-medium">{analysis.detectedRole}</span>
                    {analysis.experienceYears ? ` · ${analysis.experienceYears} years exp.` : ''}
                  </p>
                )}
              </div>

              {analysis.summary && (
                <div className="p-4 bg-muted/30 rounded-lg border border-border text-sm text-muted-foreground leading-relaxed">
                  {analysis.summary}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Button variant="primary" onClick={() => navigate('/rewriter')} className="gap-2">
                  <Zap className="w-4 h-4" /> Optimize with AI
                </Button>
                <Button variant="secondary" onClick={() => downloadReport(latestResume)} className="gap-2">
                  <FileText className="w-4 h-4" /> Download Report
                </Button>
                <Button variant="secondary" onClick={() => navigate('/upload')} className="gap-2">
                  <Upload className="w-4 h-4" /> New Resume
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Metrics */}
        <div>
          <h3 className="mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" strokeWidth={1.5} />
            AI Analysis Metrics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              label="Accuracy" value={accuracy}
              description="Overall resume quality score"
              icon={Target} color="#a855f7"
            />
            <MetricCard
              label="Precision" value={precision}
              description="Relevant skills correctly listed"
              icon={Zap} color="#60a5fa"
            />
            <MetricCard
              label="Recall" value={recall}
              description="Industry keywords covered"
              icon={Activity} color="#f59e0b"
            />
            <MetricCard
              label="F1 Score" value={f1Score}
              description="Harmonic mean of Precision & Recall"
              icon={BarChart2} color="#eab308"
            />
          </div>
          <div className="mt-3 p-3 bg-muted/20 border border-border rounded-lg text-xs text-muted-foreground">
            <strong className="text-foreground">Metrics explained:</strong>
            &nbsp;<strong>Precision</strong> = % of listed skills that are relevant &nbsp;|&nbsp;
            <strong>Recall</strong> = % of expected industry skills present in your resume &nbsp;|&nbsp;
            <strong>F1</strong> = balanced skill effectiveness score (2 × Precision × Recall) / (Precision + Recall)
          </div>
        </div>

        {/* Missing Skills — Critical Section */}
        {(analysis.missing || []).length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-destructive" strokeWidth={1.5} />
              Missing Critical Skills
              <span className="ml-auto text-xs px-2 py-1 bg-destructive/10 text-destructive border border-destructive/20 rounded-full">
                {(analysis.missing || []).length} missing
              </span>
            </h3>

            {(analysis.missingSkillDetails || []).length > 0 ? (
              <div className="space-y-3">
                {(analysis.missingSkillDetails || []).map((item: { skill: string; importance: string; reason: string }) => (
                  <div key={item.skill} className={`flex items-start gap-3 p-3 rounded-lg border ${
                    item.importance === 'high' ? 'bg-destructive/5 border-destructive/20' :
                    item.importance === 'medium' ? 'bg-yellow-500/5 border-yellow-500/20' :
                    'bg-blue-500/5 border-blue-500/20'
                  }`}>
                    <div className={`px-2 py-0.5 rounded text-xs font-medium flex-shrink-0 ${
                      item.importance === 'high' ? 'bg-destructive/20 text-destructive' :
                      item.importance === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {item.importance.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.skill}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {(analysis.missing || []).map((skill: string) => (
                  <span key={skill} className="px-3 py-1.5 bg-destructive/10 text-destructive border border-destructive/20 rounded-full text-sm flex items-center gap-1">
                    <span>+</span> {skill}
                  </span>
                ))}
              </div>
            )}

            <Button variant="primary" onClick={() => navigate('/rewriter')} className="mt-4 gap-2">
              <Zap className="w-4 h-4" /> Fix with AI Rewriter
            </Button>
          </div>
        )}

        {/* Keywords Found */}
        {(analysis.keywords || []).length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" strokeWidth={1.5} />
              Strong Keywords Found
              <span className="ml-auto text-xs px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">
                {(analysis.keywords || []).length} found
              </span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {(analysis.keywords || []).map((kw: string) => (
                <span key={kw} className="px-3 py-1.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm">
                  ✓ {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Section Breakdown */}
        {sectionEntries.length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-6 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Detailed Section Breakdown
            </h3>
            <div className="space-y-4">
              {sectionEntries.map(([key, val]) => (
                <div key={key} className={`border rounded-xl p-4 ${getStatusColor(val.score)}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(val.score)}
                      <div>
                        <h4 className="capitalize">{key}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{val.score} / 100 points</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold">{val.score}%</div>
                  </div>
                  <div className="h-2 bg-background/50 rounded-full overflow-hidden mb-3">
                    <div className="h-full bg-current rounded-full transition-all duration-1000" style={{ width: `${val.score}%` }} />
                  </div>
                  <p className="text-sm">{val.feedback}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Fixes */}
        {(analysis.quickFixes || []).length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Actionable Quick Fixes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(analysis.quickFixes || []).map((fix: string, i: number) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-sm">{fix}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTAs */}
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => navigate('/rewriter')}>
            <Zap className="w-4 h-4" /> Optimize with AI Rewriter
          </Button>
          <Button variant="secondary" onClick={() => navigate('/jd-match')}>
            <Target className="w-4 h-4" /> Compare with Job Description
          </Button>
          <Button variant="secondary" onClick={() => navigate('/upload')}>
            <Upload className="w-4 h-4" /> Upload New Resume
          </Button>
        </div>
      </div>
    </Layout>
  );
}
