import { useState } from 'react';
import { Layout } from '../components/Layout';
import { User, Briefcase, GraduationCap, Code, Folder, Palette, Eye, ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { Button } from '../components/Button';
import { StepProgress, Step } from '../components/StepProgress';

interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
}

interface Experience {
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

interface Education {
  institution: string;
  degree: string;
  graduation: string;
  gpa: string;
  coursework: string;
}

export function ResumeGenerator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    location: '',
  });
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [selectedColor, setSelectedColor] = useState('#6366f1');

  const processSteps: Step[] = [
    {
      number: 1,
      title: 'Personal Information',
      description: 'Enter your contact details and basic information',
      status: currentStep === 0 ? 'current' : currentStep > 0 ? 'completed' : 'upcoming',
      details: ['Name, email, phone with real-time validation', 'LinkedIn and GitHub profile URLs', 'Auto-format LinkedIn URL if partial', 'Location for remote/hybrid roles'],
    },
    {
      number: 2,
      title: 'Work Experience',
      description: 'Add job entries with company, title, dates, and achievements',
      status: currentStep === 1 ? 'current' : currentStep > 1 ? 'completed' : 'upcoming',
      details: ['Multiple job entries supported', 'Drag-to-reorder positions', 'Bullet points with STAR method hints', 'Date range validation'],
    },
    {
      number: 3,
      title: 'Education',
      description: 'Degree, institution, graduation year, and relevant coursework',
      status: currentStep === 2 ? 'current' : currentStep > 2 ? 'completed' : 'upcoming',
      details: ['Degree and institution details', 'GPA (optional but recommended)', 'Relevant coursework list', 'Honors and distinctions'],
    },
    {
      number: 4,
      title: 'Skills',
      description: 'Select from searchable tag picker or add custom skills',
      status: currentStep === 3 ? 'current' : currentStep > 3 ? 'completed' : 'upcoming',
      details: ['Categorized: Technical, Soft, Tools, Languages', 'Searchable tag picker', 'Custom skill entry', 'Skill level indicators'],
    },
    {
      number: 5,
      title: 'Projects & Extras',
      description: 'Personal projects, certifications, languages, and awards',
      status: currentStep === 4 ? 'current' : currentStep > 4 ? 'completed' : 'upcoming',
      details: ['GitHub project links', 'Certifications with issue dates', 'Language proficiency levels', 'Volunteer work and awards'],
    },
    {
      number: 6,
      title: 'Style & Template',
      description: 'Choose template design, color scheme, and fonts',
      status: currentStep === 5 ? 'current' : currentStep > 5 ? 'completed' : 'upcoming',
      details: ['Templates: Classic, Modern, Creative', 'Color scheme selector', 'Font family options', 'Background: solid or animated'],
    },
    {
      number: 7,
      title: 'Preview & Download',
      description: 'Review your resume, make final edits, and download as PDF',
      status: currentStep === 6 ? 'current' : currentStep > 6 ? 'completed' : 'upcoming',
      details: ['Full resume preview', 'Jump back to edit any section', 'Download as PDF instantly', 'ATS compatibility check included'],
    },
  ];

  const templates = [
    { id: 'classic', name: 'Classic', preview: 'Traditional single-column layout' },
    { id: 'modern', name: 'Modern', preview: 'Clean two-column with accent colors' },
    { id: 'creative', name: 'Creative', preview: 'Bold design with visual elements' },
  ];

  const colorSchemes = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#8b5cf6' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Rose', value: '#f43f5e' },
  ];

  const nextStep = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Full Name *</label>
                <input
                  type="text"
                  value={personalInfo.name}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              </div>
              <div>
                <label className="block mb-2">Email Address *</label>
                <input
                  type="email"
                  value={personalInfo.email}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              </div>
              <div>
                <label className="block mb-2">Phone Number *</label>
                <input
                  type="tel"
                  value={personalInfo.phone}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              </div>
              <div>
                <label className="block mb-2">Location</label>
                <input
                  type="text"
                  value={personalInfo.location}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, location: e.target.value })}
                  placeholder="San Francisco, CA"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              </div>
              <div>
                <label className="block mb-2">LinkedIn Profile</label>
                <input
                  type="url"
                  value={personalInfo.linkedin}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, linkedin: e.target.value })}
                  placeholder="linkedin.com/in/johndoe"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              </div>
              <div>
                <label className="block mb-2">GitHub Profile</label>
                <input
                  type="url"
                  value={personalInfo.github}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, github: e.target.value })}
                  placeholder="github.com/johndoe"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Work Experience
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add your work history. Use action verbs and quantify achievements when possible.
            </p>
            <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
              <p className="text-muted-foreground mb-4">No work experience added yet</p>
              <Button variant="primary">Add Work Experience</Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Education
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add your educational background, including degrees, certifications, and relevant coursework.
            </p>
            <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
              <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
              <p className="text-muted-foreground mb-4">No education added yet</p>
              <Button variant="primary">Add Education</Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Skills
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Select your skills from common categories or add custom ones.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'PostgreSQL', 'MongoDB'].map((skill) => (
                <button
                  key={skill}
                  onClick={() => {
                    if (skills.includes(skill)) {
                      setSkills(skills.filter((s) => s !== skill));
                    } else {
                      setSkills([...skills, skill]);
                    }
                  }}
                  className={`px-4 py-2 rounded-lg border transition-all ${
                    skills.includes(skill)
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:border-primary'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
            {skills.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">Selected Skills ({skills.length}):</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 mb-4">
              <Folder className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Projects & Extras
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Showcase personal projects, certifications, languages, and achievements.
            </p>
            <div className="space-y-4">
              <div className="p-4 border border-border rounded-lg">
                <h4 className="mb-3">Personal Projects</h4>
                <Button variant="secondary" className="w-full">Add Project</Button>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h4 className="mb-3">Certifications</h4>
                <Button variant="secondary" className="w-full">Add Certification</Button>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h4 className="mb-3">Languages</h4>
                <Button variant="secondary" className="w-full">Add Language</Button>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 mb-4">
              <Palette className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Style & Template
            </h3>

            <div>
              <h4 className="mb-3">Choose Template</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`p-4 border-2 rounded-lg transition-all text-left ${
                      selectedTemplate === template.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className={`h-32 mb-3 rounded ${selectedTemplate === template.id ? 'bg-primary/20' : 'bg-muted'}`} />
                    <h4 className="mb-1">{template.name}</h4>
                    <p className="text-xs text-muted-foreground">{template.preview}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-3">Color Scheme</h4>
              <div className="flex gap-3">
                {colorSchemes.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-12 h-12 rounded-lg border-2 transition-all ${
                      selectedColor === color.value ? 'border-white scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Preview & Download
            </h3>

            <div className="bg-card border border-border rounded-lg p-8 min-h-[600px]">
              <div className="max-w-2xl mx-auto bg-white text-gray-900 p-8 rounded shadow-lg">
                <div className="text-center mb-8">
                  <h1 className="text-4xl mb-2" style={{ color: selectedColor }}>
                    {personalInfo.name || 'Your Name'}
                  </h1>
                  <p className="text-sm text-gray-600">
                    {personalInfo.email} • {personalInfo.phone} • {personalInfo.location}
                  </p>
                </div>

                {skills.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-xl mb-3" style={{ color: selectedColor, borderBottom: `2px solid ${selectedColor}` }}>
                      Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-gray-100 rounded text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="text-center text-gray-400 py-12">
                  <p>Your resume will appear here</p>
                  <p className="text-sm mt-2">Complete the previous steps to see your resume preview</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1 gap-2">
                <Download className="w-5 h-5" strokeWidth={1.5} />
                Download as PDF
              </Button>
              <Button variant="secondary" className="flex-1">
                Download as DOCX
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout title="Resume Generator">
      <div className="space-y-6">
        {/* Progress Steps */}
        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <StepProgress
            steps={processSteps}
            currentStep={currentStep}
            onStepClick={(step) => setCurrentStep(step)}
          />
        </div>

        {/* Step Content */}
        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          {renderStepContent()}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="ghost"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="gap-2"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              Previous
            </Button>
            <Button
              variant="primary"
              onClick={nextStep}
              disabled={currentStep === 6}
              className="gap-2"
            >
              Next
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
