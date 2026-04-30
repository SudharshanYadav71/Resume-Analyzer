/**
 * Centralized API client for all backend AI features.
 * Reads base URL from Vite env (VITE_API_BASE_URL) with fallback.
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

async function post<T = unknown>(endpoint: string, body: object): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error((err as any).message || "Request failed");
  }
  return res.json() as Promise<T>;
}

// ── Cover Letter ──────────────────────────────────────────────────────────────

export interface CoverLetterPayload {
  jobTitle: string;
  companyName: string;
  jobDescription?: string;
  tone?: "professional" | "confident" | "friendly" | "creative";
  length?: "brief" | "standard" | "detailed";
  resumeId?: string;
}

export async function generateCoverLetter(payload: CoverLetterPayload): Promise<string> {
  const data = await post<{ coverLetter: string }>("/api/cover-letter", payload);
  return data.coverLetter;
}

// ── Resume Rewriter ───────────────────────────────────────────────────────────

export interface RewriteSuggestion {
  id: string;
  section: string;
  original: string;
  improved: string;
  reason: string;
  impact: "high" | "medium" | "low";
}

export interface RewriteResult {
  beforeScore: number;
  afterScore: number;
  suggestions: RewriteSuggestion[];
}

export async function rewriteResume(payload: {
  resumeId?: string;
  resumeText?: string;
  jobDescription?: string;
}): Promise<RewriteResult> {
  return post<RewriteResult>("/api/rewrite-resume", payload);
}

// ── JD Match ─────────────────────────────────────────────────────────────────

export interface JDMatchResult {
  matchScore: number;
  keywordsMatched: number;
  keywordsMissing: number;
  keywordsPartial: number;
  matchedSkills: string[];
  missingSkills: string[];
  partialMatches: { skill: string; note: string }[];
  keywordComparison: {
    keyword: string;
    inResume: "found" | "missing" | "weak";
    resumeMentions: number;
    inJD: "required" | "preferred" | "optional";
    note?: string;
  }[];
  recommendation: string;
}

export async function analyzeJDMatch(payload: {
  resumeId?: string;
  resumeText?: string;
  jobDescription: string;
  role?: string;
  seniority?: string;
}): Promise<JDMatchResult> {
  return post<JDMatchResult>("/api/jd-match", payload);
}
