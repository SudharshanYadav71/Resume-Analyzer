import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Sparkles, Copy, Download, RefreshCw, Briefcase, Zap, HandHeart, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';
import { useResume } from '../contexts/ResumeContext';
import { generateCoverLetter } from '../lib/api';

type Tone = 'professional' | 'confident' | 'friendly' | 'creative';
type Length = 'brief' | 'standard' | 'detailed';

interface ToneOption {
  id: Tone;
  name: string;
  icon: React.ReactNode;
  description: string;
  example: string;
}

export function CoverLetter() {
  const { latestResume } = useResume();
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [selectedTone, setSelectedTone] = useState<Tone>('professional');
  const [length, setLength] = useState<Length>('standard');
  const [jobDescription, setJobDescription] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const toneOptions: ToneOption[] = [
    {
      id: 'professional', name: 'Professional',
      icon: <Briefcase className="w-5 h-5" strokeWidth={1.5} />,
      description: 'Formal and polished, ideal for corporate roles',
      example: 'I bring 5 years of proven experience in full-stack development.',
    },
    {
      id: 'confident', name: 'Confident',
      icon: <Zap className="w-5 h-5" strokeWidth={1.5} />,
      description: 'Bold and direct, makes a strong first impression',
      example: "I don't just meet the bar — I raise it.",
    },
    {
      id: 'friendly', name: 'Friendly',
      icon: <HandHeart className="w-5 h-5" strokeWidth={1.5} />,
      description: 'Warm and personable, great for startups',
      example: "I'd love to bring my energy and curiosity to your team.",
    },
    {
      id: 'creative', name: 'Creative',
      icon: <Star className="w-5 h-5" strokeWidth={1.5} />,
      description: 'Distinctive voice, best for design/content roles',
      example: "Great products start with empathy — and that's where I begin.",
    },
  ];

  const lengthWords = { brief: '~100 words', standard: '~250 words', detailed: '~400 words' };

  const handleGenerate = async () => {
    setGenerating(true);
    setError('');
    try {
      const result = await generateCoverLetter({
        jobTitle,
        companyName,
        jobDescription,
        tone: selectedTone,
        length,
        resumeId: latestResume?.id,
      });
      setGeneratedLetter(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate cover letter');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedLetter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Cover-Letter-${companyName || 'Company'}-${jobTitle || 'Role'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Layout title="Cover Letter Generator">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
        {/* LEFT PANEL - Settings */}
        <div className="lg:col-span-4 space-y-6 overflow-y-auto">
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6 space-y-6">
            {/* Target Role */}
            <div>
              <h4 className="mb-3">Target Role</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm mb-2">Job Title *</label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="Software Engineer"
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Company *</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Google"
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  />
                </div>
              </div>
            </div>

            {/* Tone */}
            <div>
              <h4 className="mb-3">Tone</h4>
              <div className="grid grid-cols-2 gap-3">
                {toneOptions.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => setSelectedTone(tone.id)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      selectedTone === tone.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {tone.icon}
                      <span className="text-sm font-medium">{tone.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{tone.description}</p>
                    <p className="text-xs italic text-muted-foreground/70">{tone.example}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Length */}
            <div>
              <h4 className="mb-3">Length</h4>
              <div className="space-y-2">
                <input
                  type="range" min="0" max="2"
                  value={length === 'brief' ? 0 : length === 'standard' ? 1 : 2}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setLength(val === 0 ? 'brief' : val === 1 ? 'standard' : 'detailed');
                  }}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Brief</span><span>Standard</span><span>Detailed</span>
                </div>
                <p className="text-sm text-center text-primary">{lengthWords[length]}</p>
              </div>
            </div>

            {/* JD */}
            <div>
              <h4 className="mb-3">Job Description (Optional)</h4>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste JD to personalize further..."
                className="w-full h-24 px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background resize-none text-sm"
              />
            </div>

            {/* Resume indicator */}
            {latestResume && (
              <div className="flex items-center gap-2 text-xs p-2 bg-green-500/5 border border-green-500/20 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-green-400">Using resume: {latestResume.fileName}</span>
              </div>
            )}

            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
                {error}
              </div>
            )}

            <Button
              variant="primary"
              onClick={handleGenerate}
              loading={generating}
              disabled={!jobTitle || !companyName}
              className="w-full gap-2"
            >
              <Sparkles className="w-5 h-5" strokeWidth={1.5} />
              {generating ? 'Generating with AI...' : 'Generate Cover Letter'}
            </Button>
          </div>
        </div>

        {/* RIGHT PANEL - Generated Letter */}
        <div className="lg:col-span-8 space-y-4 overflow-y-auto">
          {generatedLetter ? (
            <>
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3>Cover Letter — {companyName} · {jobTitle}</h3>
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={handleCopy} className="gap-1">
                      {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                    <Button variant="ghost" onClick={handleDownload} className="gap-1">
                      <Download className="w-4 h-4" /> Download
                    </Button>
                    <Button variant="ghost" onClick={handleGenerate} loading={generating} className="gap-1">
                      <RefreshCw className="w-4 h-4" /> Regenerate
                    </Button>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-8 text-muted-foreground leading-relaxed" style={{ lineHeight: 1.8 }}>
                  {generatedLetter.split('\n\n').map((paragraph, index) => (
                    <p key={index} className={index > 0 ? 'mt-4' : ''}>
                      {paragraph.split('\n').map((line, i) => (
                        <span key={i}>{line}{i < paragraph.split('\n').length - 1 && <br />}</span>
                      ))}
                    </p>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
                <h4 className="mb-3">Tips to improve</h4>
                <div className="flex flex-wrap gap-2">
                  {['Change tone', 'Make it longer', 'Add more metrics', 'Focus on leadership'].map((tip) => (
                    <button
                      key={tip}
                      className="px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg text-sm transition-colors"
                      onClick={() => {
                        setJobDescription((prev) => prev + `\n\nPlease: ${tip.toLowerCase()}`);
                        handleGenerate();
                      }}
                    >
                      {tip}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-12 flex items-center justify-center h-full">
              <div className="text-center max-w-md">
                <Sparkles className="w-16 h-16 text-primary mx-auto mb-6" strokeWidth={1.5} />
                <h2 className="mb-3">Generate Your Cover Letter</h2>
                <p className="text-muted-foreground">
                  Fill in the job title and company, then click "Generate" to create
                  a personalized, AI-powered cover letter in seconds.
                </p>
                {latestResume && (
                  <p className="text-xs text-green-400 mt-4">
                    ✓ Your resume data will be used for personalization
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
