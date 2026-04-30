import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export interface MissingSkillDetail {
  skill: string;
  importance: 'high' | 'medium' | 'low';
  reason: string;
}

export interface CategoryScores {
  keywordMatch: number;
  formatting: number;
  workExperience: number;
  skillsAlignment: number;
  summaryBranding: number;
  educationMatch: number;
}

export interface KeywordComparison {
  keyword: string;
  found: boolean;
  importance: 'high' | 'medium' | 'low';
}

export interface ResumeAnalysis {
  score: number;
  accuracy?: number;
  precision?: number;
  recall?: number;
  f1Score?: number;
  keywords: string[];
  missing: string[];
  quickFixes: string[];
  sections: {
    contact: { score: number; feedback: string };
    experience: { score: number; feedback: string };
    education: { score: number; feedback: string };
    skills: { score: number; feedback: string };
    formatting: { score: number; feedback: string };
  };
  summary: string;
  detectedRole?: string;
  experienceYears?: number;
  topStrengths?: string[];
  missingSkillDetails?: MissingSkillDetail[];
  categoryScores?: CategoryScores;
  formattingIssues?: string[];
  optimizedSummary?: string;
  keywordComparison?: KeywordComparison[];
  rating?: 'Excellent' | 'Good' | 'Average' | 'Poor';
  ratingReason?: string;
}

export interface ResumeRecord {
  id: string;
  fileName: string;
  uploadDate: string;
  atsScore: number;
  status: string;
  analysis: ResumeAnalysis;
  resumeTextSnippet?: string;
}

interface UploadProgress {
  phase: 'uploading' | 'analyzing' | 'done' | 'error';
  percent: number;
  fileName: string;
  fileSize: string;
  error?: string;
}

interface ResumeContextType {
  latestResume: ResumeRecord | null;
  resumeHistory: ResumeRecord[];
  uploadProgress: UploadProgress | null;
  uploadResume: (file: File, jobDescription?: string) => void;
  cancelUpload: () => void;
  fetchHistory: () => Promise<void>;
  selectResume: (resume: ResumeRecord) => void;
  historyLoaded: boolean;
  downloadResume: (resume: ResumeRecord) => void;
  downloadReport: (resume: ResumeRecord) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [latestResume, setLatestResume] = useState<ResumeRecord | null>(null);
  const [resumeHistory, setResumeHistory] = useState<ResumeRecord[]>([]);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [abortController, setAbortController] = useState<XMLHttpRequest | null>(null);

  const uploadResume = useCallback((file: File, jobDescription = "") => {
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    setUploadProgress({
      phase: 'uploading',
      percent: 0,
      fileName: file.name,
      fileSize: `${sizeInMB} MB`,
    });

    const xhr = new XMLHttpRequest();
    setAbortController(xhr);

    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        const pct = Math.round((e.loaded / e.total) * 100);
        setUploadProgress((prev) =>
          prev ? { ...prev, phase: pct < 100 ? 'uploading' : 'analyzing', percent: pct } : null
        );
      }
    });

    xhr.addEventListener('load', () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300 && data.resume) {
          setLatestResume(data.resume);
          setResumeHistory((prev) => [data.resume, ...prev]);
          setUploadProgress((prev) =>
            prev ? { ...prev, phase: 'done', percent: 100 } : null
          );
        } else {
          setUploadProgress((prev) =>
            prev
              ? { ...prev, phase: 'error', error: data.message || 'Upload failed' }
              : null
          );
        }
      } catch {
        setUploadProgress((prev) =>
          prev ? { ...prev, phase: 'error', error: 'Invalid server response' } : null
        );
      }
    });

    xhr.addEventListener('error', () => {
      setUploadProgress((prev) =>
        prev ? { ...prev, phase: 'error', error: 'Network error — is the backend running?' } : null
      );
    });

    xhr.addEventListener('abort', () => {
      setUploadProgress(null);
    });

    const formData = new FormData();
    formData.append('resume', file);
    if (jobDescription) formData.append('jobDescription', jobDescription);

    xhr.open('POST', `${API_BASE}/api/resumes`);
    xhr.withCredentials = true;
    xhr.send(formData);
  }, []);

  const cancelUpload = useCallback(() => {
    if (abortController) {
      abortController.abort();
      setAbortController(null);
    }
    setUploadProgress(null);
  }, [abortController]);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/resumes`, { credentials: 'include' });
      const data = await res.json();
      if (data.resumes) {
        setResumeHistory(data.resumes);
        if (data.resumes.length > 0 && !latestResume) {
          setLatestResume(data.resumes[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    } finally {
      setHistoryLoaded(true);
    }
  }, [latestResume]);

  const selectResume = useCallback((resume: ResumeRecord) => {
    setLatestResume(resume);
  }, []);

  const downloadResume = useCallback((resume: ResumeRecord) => {
    const link = document.createElement('a');
    link.href = `${API_BASE}/api/resumes/${resume.id}/download`;
    link.download = resume.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const downloadReport = useCallback((resume: ResumeRecord) => {
    const a = resume.analysis;
    const lines = [
      `ATS ANALYSIS REPORT`,
      `${'='.repeat(50)}`,
      `File: ${resume.fileName}`,
      `Date: ${new Date(resume.uploadDate).toLocaleString()}`,
      `Overall ATS Score: ${resume.atsScore}/100`,
      ``,
      `AI METRICS`,
      `${'-'.repeat(50)}`,
      `  Accuracy:  ${a.accuracy ?? 'N/A'}/100`,
      `  Precision: ${a.precision ?? 'N/A'}/100`,
      `  Recall:    ${a.recall ?? 'N/A'}/100`,
      `  F1 Score:  ${a.f1Score ?? 'N/A'}/100`,
      `  Detected Role: ${a.detectedRole ?? 'N/A'}`,
      ``,
      `SUMMARY`,
      `${'-'.repeat(50)}`,
      a.summary || 'No summary available.',
      ``,
      `SECTION SCORES`,
      `${'-'.repeat(50)}`,
      ...(a.sections
        ? Object.entries(a.sections).map(
            ([key, val]: [string, any]) => `  ${key.charAt(0).toUpperCase() + key.slice(1)}: ${val.score}/100 — ${val.feedback}`
          )
        : ['  No section data']),
      ``,
      `KEYWORDS FOUND`,
      `${'-'.repeat(50)}`,
      `  ${(a.keywords || []).join(', ') || 'None'}`,
      ``,
      `MISSING KEYWORDS`,
      `${'-'.repeat(50)}`,
      `  ${(a.missing || []).join(', ') || 'None'}`,
      ``,
      `QUICK FIXES`,
      `${'-'.repeat(50)}`,
      ...(a.quickFixes || []).map((fix: string, i: number) => `  ${i + 1}. ${fix}`),
      ``,
      `TOP STRENGTHS`,
      `${'-'.repeat(50)}`,
      ...(a.topStrengths || []).map((s: string) => `  • ${s}`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ATS-Report-${resume.fileName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  return (
    <ResumeContext.Provider
      value={{
        latestResume,
        resumeHistory,
        uploadProgress,
        uploadResume,
        cancelUpload,
        fetchHistory,
        selectResume,
        historyLoaded,
        downloadResume,
        downloadReport,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
