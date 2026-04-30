import { useState } from 'react';
import { Link } from 'react-router';
import {
  Sparkles,
  X,
  Check,
  Gauge,
  Pencil,
  FileText,
  TrendingUp,
  Mail,
  Upload,
  List,
  Trophy,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
} from 'lucide-react';
import { Button } from '../components/Button';

export function Landing() {
  const [expandedFaq, setExpandedFaq] = useState<number[]>([0, 1]);

  const toggleFaq = (index: number) => {
    setExpandedFaq((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const features = [
    {
      icon: <Gauge className="w-6 h-6" strokeWidth={1.5} />,
      title: 'ATS Score Analyzer',
      description:
        'Get a 0-100 compatibility score with a full checklist of what is passing and what is failing.',
    },
    {
      icon: <Pencil className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Resume Rewriter',
      description:
        'AI rewrites every weak bullet using the STAR method with action verbs and quantified outcomes.',
    },
    {
      icon: <FileText className="w-6 h-6" strokeWidth={1.5} />,
      title: 'JD Match',
      description:
        'Paste any job description and see exactly which keywords you are missing and which skills to add.',
    },
    {
      icon: <TrendingUp className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Salary Insights',
      description:
        'See real salary ranges for your role, experience level, and city - with the skills that pay the most.',
    },
    {
      icon: <Mail className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Cover Letter Generator',
      description:
        'Generate a tailored cover letter in 4 tones - professional, confident, friendly, or creative.',
    },
    {
      icon: <TrendingUp className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Progress Tracker',
      description:
        'Track your ATS score week over week and follow a personalized roadmap to your dream role.',
    },
  ];

  const steps = [
    {
      icon: <Upload className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Upload your resume',
      description: 'PDF or DOCX. Takes 10 seconds.',
    },
    {
      icon: <Sparkles className="w-8 h-8" strokeWidth={1.5} />,
      title: 'AI analyzes everything',
      description: 'Keywords, formatting, ATS rules, skill gaps - all checked instantly.',
    },
    {
      icon: <List className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Get your action plan',
      description: 'Exact fixes ranked by impact. Fix the top 3 and your score jumps.',
    },
    {
      icon: <Trophy className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Apply with confidence',
      description: 'Rewritten resume, matched JD, cover letter ready. Go get hired.',
    },
  ];

  const faqs = [
    {
      question: 'Is my resume data private?',
      answer:
        'Yes, absolutely. Your resume data is encrypted and never shared with third parties. We use it only to provide you with analysis and suggestions. You can delete your data anytime from your account settings.',
    },
    {
      question: 'What file formats do you support?',
      answer:
        'We support PDF and DOCX formats. These are the most common resume formats and work best with our AI analysis engine.',
    },
    {
      question: 'How accurate is the ATS score?',
      answer:
        'Our ATS score is based on the same criteria used by major applicant tracking systems like Greenhouse, Lever, and Workday. We analyze 50+ factors including keyword density, formatting, section structure, and readability.',
    },
    {
      question: 'Can I use this for any job or industry?',
      answer:
        'Yes! Our AI is trained on resumes across all industries and job levels - from entry-level to executive positions, across tech, finance, healthcare, marketing, and more.',
    },
    {
      question: 'Do I need to create an account to try?',
      answer:
        'No credit card required. You can analyze your first resume without creating an account. Sign up to save your analysis history and unlock all features.',
    },
    {
      question: 'How is this different from other resume checkers?',
      answer:
        'Unlike basic grammar checkers, we use AI to analyze ATS compatibility, rewrite bullet points with action verbs and metrics, match you to specific job descriptions, and provide salary insights - all in one platform.',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Fixed Topbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-medium">Resume Analyzer</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm hover:text-primary transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm hover:text-primary transition-colors">
                How it works
              </a>
              <a href="#faq" className="text-sm hover:text-primary transition-colors">
                FAQ
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm hover:text-primary transition-colors">
                Sign in
              </Link>
              <Link to="/login">
                <Button variant="primary">Get started free</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 min-h-screen flex flex-col justify-center">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" strokeWidth={1.5} />
            <span className="text-sm text-primary">AI-powered resume analysis</span>
          </div>

          <h1 className="mb-6" style={{ fontSize: '56px', lineHeight: '1.1', letterSpacing: '-0.03em' }}>
            Get hired faster with an <span className="text-primary">AI-optimized resume</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
            Upload your resume in seconds. Our AI analyzes ATS compatibility, rewrites weak bullet
            points, matches you to job descriptions, and gives you a score that actually gets you
            interviews.
          </p>

          <div className="flex items-center justify-center gap-4 mb-16">
            <Link to="/login">
              <Button variant="primary" className="gap-2 text-base px-6 py-3">
                <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                Analyze my resume
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-8">
            <h3 className="text-2xl mb-6">Without Resume Analyzer</h3>
            <div className="space-y-4">
              {[
                'Rejected by ATS before a human reads it',
                'Generic bullet points that do not stand out',
                'No idea which keywords are missing',
                'Guessing on salary expectations',
                'Cover letters that feel copy-pasted',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
            <h3 className="text-2xl mb-6">With Resume Analyzer</h3>
            <div className="space-y-4">
              {[
                'ATS score with exact fixes to pass screening',
                'AI rewrites every bullet with action verbs + metrics',
                'Keyword gap analysis vs the actual job description',
                'Real salary range for your skills and city',
                'Personalized cover letter in 30 seconds',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Everything you need to land the interview</h2>
            <p className="text-muted-foreground">Powerful AI tools built for modern job seekers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-2xl p-7 hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 bg-[#0d1117]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Go from resume to offer in 4 steps</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 border-t-2 border-dashed border-primary/30" />
                )}
                <div className="relative">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white mb-4 mx-auto">
                    {step.icon}
                  </div>
                  <h4 className="text-center mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground text-center">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-sm mb-4">
                <Check className="w-4 h-4" strokeWidth={2} />
                Analysis Complete
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-5xl mb-2">78</div>
                <div className="text-sm text-muted-foreground">ATS Score</div>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-2">12</div>
                <div className="text-sm text-muted-foreground">Keywords Matched</div>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-2">5</div>
                <div className="text-sm text-muted-foreground">Quick Fixes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Frequently asked questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-accent transition-colors"
                >
                  <span className="font-medium">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedFaq.includes(i) ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {expandedFaq.includes(i) && (
                  <div className="px-6 pb-6">
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl mb-6">Your next job starts with a better resume</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join 12,400+ candidates who improved their ATS score by an average of +24 points.
          </p>
          <div className="flex items-center justify-center gap-4 mb-4">
            <Link to="/login">
              <Button variant="primary" className="gap-2 text-base px-6 py-3">
                <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                Analyze my resume
              </Button>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            No credit card required · Free forever plan available
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-[#060910] border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-medium">Resume Analyzer</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                AI-powered resume analysis to help you land your dream job
              </p>
              <div className="flex gap-3">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Github className="w-5 h-5" strokeWidth={1.5} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Twitter className="w-5 h-5" strokeWidth={1.5} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Linkedin className="w-5 h-5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Changelog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Templates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <p className="text-xs text-muted-foreground text-center">
              © 2025 Resume Analyzer · Made with AI · Privacy · Terms
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
