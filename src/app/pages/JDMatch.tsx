import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Sparkles, ChevronDown, FileText, CheckCircle2, XCircle, AlertCircle, Download } from 'lucide-react';
import { Button } from '../components/Button';
import { useResume } from '../contexts/ResumeContext';
import { analyzeJDMatch, type JDMatchResult } from '../lib/api';

export function JDMatch() {
  const { latestResume } = useResume();
  const [jobDescription, setJobDescription] = useState('');
  const [selectedRole, setSelectedRole] = useState('Software Engineer');
  const [seniority, setSeniority] = useState<'Junior' | 'Mid' | 'Senior'>('Mid');
  const [result, setResult] = useState<JDMatchResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    setAnalyzing(true);
    setError('');
    try {
      const data = await analyzeJDMatch({
        resumeId: latestResume?.id,
        jobDescription,
        role: selectedRole,
        seniority,
      });
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze match');
    } finally {
      setAnalyzing(false);
    }
  };

  const loadExample = () => {
    setJobDescription(`Senior Software Engineer - Full Stack

We're looking for an experienced Software Engineer to join our growing team. You'll work on building scalable web applications using modern technologies.

Required Skills:
- 5+ years of experience with React and TypeScript
- Strong backend experience with Node.js and REST APIs
- Experience with Docker and Kubernetes
- AWS cloud infrastructure experience
- GraphQL API development
- CI/CD pipelines and DevOps practices
- Agile/Scrum methodologies

Preferred:
- Experience with testing frameworks (Jest, Cypress)
- MongoDB or PostgreSQL
- Microservices architecture

Responsibilities:
- Design and implement new features
- Collaborate with cross-functional teams
- Mentor junior developers
- Participate in code reviews`);
  };

  const exportTable = () => {
    if (!result) return;
    const lines = [
      'Keyword,In Resume,Mentions,In JD,Note',
      ...result.keywordComparison.map((k) =>
        `${k.keyword},${k.inResume},${k.resumeMentions ?? 0},${k.inJD},${k.note || ''}`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jd-match-keywords.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Layout title="JD Match Analysis">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-140px)]">
        {/* LEFT PANEL */}
        <div className="flex flex-col space-y-4">
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6 flex-1 flex flex-col">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
              Step 1 — Paste job description
            </p>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job description here..."
              className="flex-1 min-h-[320px] w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />

            <button onClick={loadExample} className="text-sm text-muted-foreground hover:text-foreground transition-colors mt-3 text-left">
              Or try an example →
            </button>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="block text-sm mb-2">Target Role</label>
                  <div className="relative">
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary appearance-none pr-10"
                    >
                      <option>Software Engineer</option>
                      <option>Frontend Developer</option>
                      <option>Backend Developer</option>
                      <option>Full Stack Developer</option>
                      <option>DevOps Engineer</option>
                      <option>Data Engineer</option>
                      <option>Product Manager</option>
                      <option>Data Scientist</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Seniority Level</label>
                <div className="flex gap-2">
                  {(['Junior', 'Mid', 'Senior'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setSeniority(level)}
                      className={`flex-1 px-4 py-2 rounded-lg border transition-all ${
                        seniority === level
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card border-border hover:border-primary/50'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Resume indicator */}
            {latestResume && (
              <div className="flex items-center gap-2 text-xs p-2 mt-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-green-400">Comparing against: {latestResume.fileName}</span>
              </div>
            )}

            {!latestResume && (
              <div className="flex items-center gap-2 text-xs p-2 mt-3 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
                <AlertCircle className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-400">Upload a resume first for best results</span>
              </div>
            )}

            {error && (
              <div className="p-3 mt-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">{error}</div>
            )}

            <Button
              variant="primary"
              onClick={handleAnalyze}
              disabled={!jobDescription.trim() || analyzing || !latestResume}
              loading={analyzing}
              className="w-full mt-4 gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {analyzing ? 'AI is analyzing...' : 'Analyze Match'}
            </Button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col space-y-4 overflow-y-auto">
          {result ? (
            <>
              {/* Match Score */}
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="mb-2">Job Compatibility Score</h3>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded">
                        {result.keywordsMatched} matched
                      </span>
                      <span className="text-xs px-2 py-1 bg-destructive/10 text-destructive border border-destructive/20 rounded">
                        {result.keywordsMissing} missing
                      </span>
                      <span className="text-xs px-2 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded">
                        {result.keywordsPartial} partial
                      </span>
                    </div>
                  </div>
                  {/* Score Ring */}
                  <div className="relative w-28 h-28">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="56" cy="56" r="46" stroke="currentColor" strokeWidth="8" fill="none" className="text-muted" />
                      <circle
                        cx="56" cy="56" r="46"
                        stroke={result.matchScore >= 80 ? '#22c55e' : result.matchScore >= 60 ? '#eab308' : '#ef4444'}
                        strokeWidth="8" fill="none"
                        strokeDasharray={`${2 * Math.PI * 46}`}
                        strokeDashoffset={`${2 * Math.PI * 46 * (1 - result.matchScore / 100)}`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold">{result.matchScore}%</span>
                    </div>
                  </div>
                </div>

                {/* Matched Skills */}
                <div className="mb-4">
                  <h4 className="mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" strokeWidth={1.5} />
                    Matched Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.matchedSkills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Skills */}
                <div className="mb-4">
                  <h4 className="mb-3 flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-destructive" strokeWidth={1.5} />
                    Missing Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.missingSkills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-destructive/10 text-destructive border border-destructive/20 rounded-full text-sm flex items-center gap-1">
                        <span>+</span> {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Partial Matches */}
                {result.partialMatches.length > 0 && (
                  <div>
                    <h4 className="mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-400" strokeWidth={1.5} />
                      Partial Matches
                    </h4>
                    <div className="space-y-2">
                      {result.partialMatches.map((match) => (
                        <div key={match.skill} className="px-3 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="text-yellow-400 font-medium">{match.skill}</span>
                            <span className="text-xs text-muted-foreground">{match.note}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Keyword Comparison Table */}
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3>Keyword Comparison</h3>
                  <button onClick={exportTable} className="text-sm text-primary hover:underline flex items-center gap-1">
                    <Download className="w-4 h-4" /> Export CSV
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-3 text-xs text-muted-foreground uppercase tracking-wider">Keyword</th>
                        <th className="text-left py-3 px-3 text-xs text-muted-foreground uppercase tracking-wider">In Resume</th>
                        <th className="text-left py-3 px-3 text-xs text-muted-foreground uppercase tracking-wider">In JD</th>
                        <th className="py-3 px-3"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.keywordComparison.map((item, index) => (
                        <tr
                          key={item.keyword}
                          className={`border-b border-border ${
                            index % 2 === 1 ? 'bg-muted/20' : ''
                          } ${item.inResume === 'missing' ? 'border-l-2 border-l-destructive' : ''}`}
                        >
                          <td className="py-3 px-3 font-medium">{item.keyword}</td>
                          <td className="py-3 px-3">
                            {item.inResume === 'found' && (
                              <span className="flex items-center gap-2 text-green-400">
                                <span className="w-2 h-2 bg-green-500 rounded-full" />
                                Found ({item.resumeMentions} mentions)
                              </span>
                            )}
                            {item.inResume === 'missing' && (
                              <span className="flex items-center gap-2 text-destructive">
                                <span className="w-2 h-2 bg-destructive rounded-full" />
                                Not found
                              </span>
                            )}
                            {item.inResume === 'weak' && (
                              <span className="flex items-center gap-2 text-yellow-400">
                                <span className="w-2 h-2 bg-yellow-500 rounded-full" />
                                Weak {item.note ? `(${item.note})` : ''}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3">
                            {item.inJD === 'required' && <span className="text-foreground font-medium">✓ Required</span>}
                            {item.inJD === 'preferred' && <span className="text-muted-foreground">✓ Preferred</span>}
                            {item.inJD === 'optional' && <span className="text-muted-foreground">○ Optional</span>}
                          </td>
                          <td className="py-3 px-3 text-right">
                            {item.inResume === 'missing' && (
                              <button
                                onClick={() => window.location.href = '/rewriter'}
                                className="text-xs text-primary hover:underline"
                              >
                                Add to resume
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AI Recommendation */}
              <div className="bg-card border-l-4 border-l-primary border-y border-r border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <h4 className="mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  AI Recommendation
                </h4>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {result.recommendation}
                </p>
                <Button variant="primary" onClick={() => window.location.href = '/rewriter'}>
                  Rewrite Resume
                </Button>
              </div>
            </>
          ) : (
            /* Empty state */
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-12 flex items-center justify-center h-full">
              <div className="text-center max-w-md">
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-24 bg-primary/20 rounded-lg border-2 border-primary/40 transform -rotate-6">
                      <FileText className="w-8 h-8 text-primary/60 mx-auto mt-8" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-24 bg-purple-500/20 rounded-lg border-2 border-purple-500/40 transform rotate-6 translate-x-6">
                      <FileText className="w-8 h-8 text-purple-500/60 mx-auto mt-8" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-3xl">⇄</div>
                  </div>
                </div>

                <h2 className="mb-3">Paste a job description to start</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  We'll compare your resume against the role and show exactly what's missing.
                </p>
                {latestResume && (
                  <p className="text-xs text-green-400 mt-2">
                    ✓ Your resume ({latestResume.fileName}) is ready for comparison
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
