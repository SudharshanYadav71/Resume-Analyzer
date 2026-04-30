import { useState } from 'react';
import { Layout } from '../components/Layout';
import { TrendingUp, Award, Briefcase, Target, CheckCircle2, Circle, Plus } from 'lucide-react';
import { Button } from '../components/Button';

interface WeekPlan {
  week: number;
  title: string;
  tasks: string[];
  status: 'completed' | 'in-progress' | 'upcoming';
  progress?: number;
}

interface Application {
  company: string;
  role: string;
  date: string;
  status: 'applied' | 'in-review' | 'interview' | 'offer' | 'rejected';
  logo: string;
  details?: string;
  interviewDate?: string;
  salary?: string;
}

export function ProgressTracker() {
  const [selectedWeek, setSelectedWeek] = useState(2);
  const [recommendations, setRecommendations] = useState([
    { task: 'Add quantified metrics to 2 bullets', impact: 'High', checked: false },
    { task: 'Include GitHub profile link', impact: 'Medium', checked: false },
    { task: 'Get 1 more certification', impact: 'Medium', checked: false },
    { task: 'Optimize LinkedIn headline', impact: 'Low', checked: false },
  ]);

  const scoreHistory = [
    { week: 'Week 1', score: 52 },
    { week: 'Week 2', score: 58 },
    { week: 'Week 3', score: 61 },
    { week: 'Week 4', score: 67 },
    { week: 'Week 5', score: 72 },
    { week: 'Week 6', score: 78 },
  ];

  const improvements = [
    { date: 'Apr 22', action: 'Added Docker to skills', points: 4 },
    { date: 'Apr 18', action: 'Rewrote 3 experience bullets', points: 6 },
    { date: 'Apr 12', action: 'Added LinkedIn URL', points: 2 },
    { date: 'Apr 8', action: 'Fixed formatting issues', points: 5 },
    { date: 'Apr 1', action: 'First analysis (baseline)', points: 52 },
  ];

  const toggleRecommendation = (index: number) => {
    setRecommendations((prev) =>
      prev.map((rec, i) => (i === index ? { ...rec, checked: !rec.checked } : rec))
    );
  };

  const weeklyPlan: WeekPlan[] = [
    {
      week: 1,
      title: 'Foundation',
      tasks: ['Update resume format', 'Add missing keywords', 'Fix ATS issues'],
      status: 'completed',
    },
    {
      week: 2,
      title: 'Skills Gap',
      tasks: ['Learn Docker basics (3h)', 'Set up GitHub profile', 'Add CI/CD project'],
      status: 'completed',
    },
    {
      week: 3,
      title: 'Hands-on Project',
      tasks: ['Build a REST API project', 'Deploy to AWS free tier', 'Document on GitHub'],
      status: 'in-progress',
      progress: 60,
    },
    {
      week: 4,
      title: 'Interview Prep',
      tasks: ['Practice 20 LeetCode mediums', 'Mock behavioral interview', 'Research target companies'],
      status: 'upcoming',
    },
    {
      week: 5,
      title: 'Applications',
      tasks: ['Apply to 10 companies', 'Customize cover letter per role', 'Follow up on applications'],
      status: 'upcoming',
    },
    {
      week: 6,
      title: 'Negotiation Ready',
      tasks: ['Research salary ranges', 'Prepare counter-offer script', 'Review offer checklist'],
      status: 'upcoming',
    },
  ];

  const applications: Application[] = [
    { company: 'Google', role: 'SWE II', date: 'Apr 20', status: 'applied', logo: 'G' },
    { company: 'Stripe', role: 'Backend Eng', date: 'Apr 18', status: 'applied', logo: 'S' },
    { company: 'Figma', role: 'Frontend Eng', date: 'Apr 15', status: 'applied', logo: 'F' },
    { company: 'Notion', role: 'Full Stack', date: 'Apr 10', status: 'in-review', logo: 'N', details: 'Recruiter viewed' },
    { company: 'Vercel', role: 'Platform Eng', date: 'Apr 8', status: 'in-review', logo: 'V' },
    { company: 'Anthropic', role: 'ML Engineer', date: 'Apr 5', status: 'interview', logo: 'A', details: 'Round 2 — Technical', interviewDate: 'Apr 28 at 2pm' },
    { company: 'Linear', role: 'Software Eng', date: 'Apr 1', status: 'offer', logo: 'L', salary: '$145k' },
    { company: 'Meta', role: 'Frontend Eng', date: 'Mar 28', status: 'rejected', logo: 'M' },
  ];

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'applied':
        return 'bg-muted';
      case 'in-review':
        return 'bg-yellow-500/20 border-yellow-500/30';
      case 'interview':
        return 'bg-primary/20 border-primary/30';
      case 'offer':
        return 'bg-green-500/20 border-green-500/30';
      case 'rejected':
        return 'bg-destructive/20 border-destructive/30';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'Medium':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'Low':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    }
  };

  const maxScore = Math.max(...scoreHistory.map((s) => s.score));

  return (
    <Layout title="Progress Tracker">
      <div className="space-y-6">
        {/* Top Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center justify-between mb-3">
              <h4>ATS Score</h4>
              <span className="text-xs text-green-500 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" strokeWidth={2} />
                +12 this week
              </span>
            </div>
            <p className="text-4xl mb-1">78</p>
            <p className="text-sm text-muted-foreground">Current score</p>
          </div>

          <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center justify-between mb-3">
              <h4>Skills Added</h4>
              <Award className="w-5 h-5 text-primary" strokeWidth={1.5} />
            </div>
            <p className="text-4xl mb-1">6</p>
            <p className="text-sm text-muted-foreground">Since last analysis</p>
          </div>

          <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center justify-between mb-3">
              <h4>Applications</h4>
              <Briefcase className="w-5 h-5 text-primary" strokeWidth={1.5} />
            </div>
            <p className="text-4xl mb-1">8</p>
            <p className="text-sm text-muted-foreground">3 pending · 1 interview</p>
          </div>

          <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center justify-between mb-3">
              <h4>Profile Strength</h4>
              <Target className="w-5 h-5 text-primary" strokeWidth={1.5} />
            </div>
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    className="text-muted"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 28}`}
                    strokeDashoffset={`${2 * Math.PI * 28 * (1 - 0.72)}`}
                    className="text-primary"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-sm">
                  72%
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Good</p>
            </div>
          </div>
        </div>

        {/* Score History Chart */}
        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <h3 className="mb-6">Score History</h3>

          <div className="relative h-64">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-muted-foreground">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            {/* Chart area */}
            <div className="ml-8 h-full pb-8 relative">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="border-t border-border" />
                ))}
              </div>

              {/* Line chart */}
              <svg className="absolute inset-0 w-full h-full" style={{ paddingBottom: '32px' }}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Area fill */}
                <path
                  d={`M 0,${256 - (scoreHistory[0].score / 100) * 224} ${scoreHistory
                    .map((point, i) => {
                      const x = (i / (scoreHistory.length - 1)) * 100;
                      const y = 256 - (point.score / 100) * 224;
                      return `L ${x}%,${y}`;
                    })
                    .join(' ')} L 100%,256 L 0,256 Z`}
                  fill="url(#scoreGradient)"
                />

                {/* Line */}
                <path
                  d={`M 0,${256 - (scoreHistory[0].score / 100) * 224} ${scoreHistory
                    .map((point, i) => {
                      const x = (i / (scoreHistory.length - 1)) * 100;
                      const y = 256 - (point.score / 100) * 224;
                      return `L ${x}%,${y}`;
                    })
                    .join(' ')}`}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2"
                />

                {/* Points */}
                {scoreHistory.map((point, i) => {
                  const x = (i / (scoreHistory.length - 1)) * 100;
                  const y = 256 - (point.score / 100) * 224;
                  const isLatest = i === scoreHistory.length - 1;

                  return (
                    <g key={i}>
                      <circle
                        cx={`${x}%`}
                        cy={y}
                        r={isLatest ? 6 : 4}
                        fill="#6366f1"
                        stroke="#0b1220"
                        strokeWidth="2"
                      />
                      {isLatest && (
                        <text
                          x={`${x}%`}
                          y={y - 15}
                          textAnchor="middle"
                          fill="#6366f1"
                          fontSize="12"
                        >
                          Current: {point.score}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* X-axis labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground">
                {scoreHistory.map((point) => (
                  <span key={point.week}>{point.week}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Improvement History */}
          <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4">Improvement History</h3>
            <div className="space-y-3">
              {improvements.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm">{item.action}</p>
                      <span className="text-xs text-green-500">+{item.points} pts</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Recommended Actions */}
          <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
            <h3 className="mb-4">Next Recommended Actions</h3>
            <div className="space-y-3">
              {recommendations.map((item, index) => (
                <label
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleRecommendation(index)}
                    className="w-5 h-5 rounded border-border text-primary focus:ring-2 focus:ring-primary cursor-pointer"
                  />
                  <div className="flex-1">
                    <p className="text-sm">{item.task}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded border ${getImpactColor(item.impact)}`}
                  >
                    {item.impact}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Week-by-Week Roadmap */}
        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <h3 className="mb-6">6-Week Learning Roadmap</h3>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
            <div
              className="absolute left-4 top-0 w-0.5 bg-primary transition-all duration-500"
              style={{ height: `${(selectedWeek / (weeklyPlan.length - 1)) * 100}%` }}
            />

            <div className="space-y-6">
              {weeklyPlan.map((week, index) => {
                const isCompleted = week.status === 'completed';
                const isCurrent = week.status === 'in-progress';
                const isUpcoming = week.status === 'upcoming';

                return (
                  <div key={index} className="flex gap-4">
                    <div className="relative flex-shrink-0">
                      <div
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                          isCompleted
                            ? 'bg-green-500 border-green-500'
                            : isCurrent
                            ? 'bg-primary border-primary animate-pulse'
                            : 'bg-background border-border'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-white" strokeWidth={2} />
                        ) : isCurrent ? (
                          <Circle className="w-4 h-4 text-primary-foreground" strokeWidth={2} />
                        ) : (
                          <span className="text-xs text-muted-foreground">{week.week}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex-1 pb-6">
                      <div className="flex items-start justify-between mb-2">
                        <h4>Week {week.week} — {week.title}</h4>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            isCompleted
                              ? 'bg-green-500/10 text-green-500'
                              : isCurrent
                              ? 'bg-yellow-500/10 text-yellow-500'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {isCompleted ? 'Done' : isCurrent ? 'In Progress' : 'Upcoming'}
                        </span>
                      </div>

                      <ul className="space-y-1 text-sm text-muted-foreground mb-2">
                        {week.tasks.map((task, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1">•</span>
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>

                      {isCurrent && week.progress && (
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="text-primary">{week.progress}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all duration-500"
                              style={{ width: `${week.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Application Status Board */}
        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <h3 className="mb-6">Application Status Board</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Applied Column */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm text-muted-foreground">Applied</h4>
                <span className="text-xs px-2 py-0.5 bg-muted rounded">
                  {applications.filter((a) => a.status === 'applied').length}
                </span>
              </div>
              <div className="space-y-2">
                {applications
                  .filter((a) => a.status === 'applied')
                  .map((app, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg border ${getStatusColor(app.status)}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground">
                          {app.logo}
                        </div>
                        <p className="text-sm flex-1">{app.company}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{app.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{app.date}</p>
                    </div>
                  ))}
                <Button variant="ghost" className="w-full text-xs gap-1">
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  Add application
                </Button>
              </div>
            </div>

            {/* In Review Column */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm text-yellow-500">In Review</h4>
                <span className="text-xs px-2 py-0.5 bg-yellow-500/10 rounded">
                  {applications.filter((a) => a.status === 'in-review').length}
                </span>
              </div>
              <div className="space-y-2">
                {applications
                  .filter((a) => a.status === 'in-review')
                  .map((app, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg border ${getStatusColor(app.status)}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-xs text-white">
                          {app.logo}
                        </div>
                        <p className="text-sm flex-1">{app.company}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{app.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{app.date}</p>
                      {app.details && (
                        <p className="text-xs text-yellow-500 mt-2 px-2 py-1 bg-yellow-500/10 rounded">
                          {app.details}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Interview Column */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm text-primary">Interview</h4>
                <span className="text-xs px-2 py-0.5 bg-primary/10 rounded">
                  {applications.filter((a) => a.status === 'interview').length}
                </span>
              </div>
              <div className="space-y-2">
                {applications
                  .filter((a) => a.status === 'interview')
                  .map((app, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg border-2 ${getStatusColor(app.status)}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground">
                          {app.logo}
                        </div>
                        <p className="text-sm flex-1">{app.company}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{app.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{app.date}</p>
                      {app.details && (
                        <p className="text-xs text-primary mt-2">{app.details}</p>
                      )}
                      {app.interviewDate && (
                        <p className="text-xs px-2 py-1 bg-primary/10 text-primary rounded mt-2">
                          Interview: {app.interviewDate}
                        </p>
                      )}
                      <div className="flex gap-2 mt-3">
                        <button className="text-xs text-muted-foreground hover:text-foreground">
                          Prep notes
                        </button>
                        <button className="text-xs text-muted-foreground hover:text-foreground">
                          Add outcome
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Offer/Rejected Column */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm text-muted-foreground">Outcome</h4>
                <span className="text-xs px-2 py-0.5 bg-muted rounded">
                  {applications.filter((a) => a.status === 'offer' || a.status === 'rejected')
                    .length}
                </span>
              </div>
              <div className="space-y-2">
                {applications
                  .filter((a) => a.status === 'offer')
                  .map((app, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg border-2 border-green-500 bg-green-500/10"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-xs text-white">
                          {app.logo}
                        </div>
                        <p className="text-sm flex-1">{app.company}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{app.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{app.date}</p>
                      {app.salary && (
                        <p className="text-xs text-green-500 mt-2">Offer: {app.salary}</p>
                      )}
                    </div>
                  ))}
                {applications
                  .filter((a) => a.status === 'rejected')
                  .map((app, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg border border-destructive/30 bg-destructive/10"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-xs text-white">
                          {app.logo}
                        </div>
                        <p className="text-sm flex-1">{app.company}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{app.role}</p>
                      <p className="text-xs text-destructive mt-1">{app.date} — No feedback</p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
