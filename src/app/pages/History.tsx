import { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { FileSearch, Upload, FileText, Eye, Download, BarChart2, Trash2 } from 'lucide-react';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router';
import { useResume } from '../contexts/ResumeContext';

export function History() {
  const navigate = useNavigate();
  const { resumeHistory, fetchHistory, historyLoaded, selectResume, downloadReport, downloadResume } = useResume();

  useEffect(() => {
    if (!historyLoaded) fetchHistory();
  }, []);

  if (!historyLoaded) {
    return (
      <Layout title="History">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading history...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (resumeHistory.length === 0) {
    return (
      <Layout title="History">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileSearch className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="mb-3">No analyses yet</h2>
            <p className="text-muted-foreground mb-6">
              Upload your resume to get started with AI-powered analysis and insights
            </p>
            <Button
              variant="primary"
              onClick={() => navigate('/upload')}
              className="inline-flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload Resume
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const getScoreColor = (score: number) =>
    score >= 80 ? 'text-green-400' : score >= 60 ? 'text-yellow-400' : 'text-destructive';

  const getScoreBg = (score: number) =>
    score >= 80 ? 'bg-green-500/10 border-green-500/20' : score >= 60 ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-destructive/10 border-destructive/20';

  return (
    <Layout title="History">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2>Analysis History</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {resumeHistory.length} resume{resumeHistory.length !== 1 ? 's' : ''} analyzed
            </p>
          </div>
          <Button variant="primary" onClick={() => navigate('/upload')}>
            <Upload className="w-4 h-4" />
            New Upload
          </Button>
        </div>

        <div className="space-y-3">
          {resumeHistory.map((item) => (
            <div
              key={item.id}
              className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-5 hover:border-primary/40 transition-all group"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${getScoreBg(item.atsScore)}`}>
                    <FileText className={`w-6 h-6 ${getScoreColor(item.atsScore)}`} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-medium">{item.fileName}</h4>
                    <p className="text-sm text-muted-foreground">
                      {new Date(item.uploadDate).toLocaleDateString('en-US', {
                        month: 'long', day: 'numeric', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                    {item.analysis?.detectedRole && (
                      <p className="text-xs text-primary mt-0.5">{item.analysis.detectedRole}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  {/* Score */}
                  <div className="text-right">
                    <p className={`text-3xl font-bold ${getScoreColor(item.atsScore)}`}>
                      {item.atsScore}%
                    </p>
                    <p className="text-xs text-muted-foreground">ATS Score</p>
                  </div>

                  {/* Metrics mini display */}
                  {item.analysis?.precision != null && (
                    <div className="hidden md:flex gap-3 text-xs text-muted-foreground border-l border-border pl-4">
                      <div className="text-center">
                        <p className="text-blue-400 font-semibold text-base">{item.analysis.precision}%</p>
                        <p>Precision</p>
                      </div>
                      <div className="text-center">
                        <p className="text-yellow-400 font-semibold text-base">{item.analysis.recall}%</p>
                        <p>Recall</p>
                      </div>
                      <div className="text-center">
                        <p className="text-purple-400 font-semibold text-base">{item.analysis.f1Score}%</p>
                        <p>F1</p>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => { selectResume(item); navigate('/dashboard'); }}
                      className="p-2 hover:bg-accent rounded-lg transition-colors"
                      title="View full analysis"
                    >
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => { selectResume(item); navigate('/ats-score'); }}
                      className="p-2 hover:bg-accent rounded-lg transition-colors"
                      title="View ATS report"
                    >
                      <BarChart2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => downloadReport(item)}
                      className="p-2 hover:bg-accent rounded-lg transition-colors"
                      title="Download report"
                    >
                      <Download className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => downloadResume(item)}
                      className="p-2 hover:bg-accent rounded-lg transition-colors"
                      title="Download resume file"
                    >
                      <FileText className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Keywords preview */}
              {(item.analysis?.keywords || []).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(item.analysis.keywords as string[]).slice(0, 6).map((kw) => (
                    <span key={kw} className="px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/10 rounded text-xs">
                      {kw}
                    </span>
                  ))}
                  {(item.analysis?.missing || []).slice(0, 3).map((m: string) => (
                    <span key={m} className="px-2 py-0.5 bg-destructive/10 text-destructive border border-destructive/10 rounded text-xs">
                      +{m}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
