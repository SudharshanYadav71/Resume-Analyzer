import express from "express";
import cors from "cors";
import multer from "multer";
import session from "express-session";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import path from "path";
import { promises as fs } from "fs";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import mammoth from "mammoth";
import {
  analyzeResume,
  generateCoverLetter,
  rewriteResume,
  analyzeJDMatch,
  analyzeLinkedInProfile,
  analyzeGitHubProjects,
} from "./analysisService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const SESSION_SECRET = process.env.SESSION_SECRET || "dev-session-secret-change-me";
const BCRYPT_ROUNDS = 12;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

const upload = multer({
  dest: UPLOADS_DIR,
  limits: { fileSize: 10 * 1024 * 1024 },
});

async function ensureStorage() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  try {
    await fs.access(DB_FILE);
  } catch {
    const initialDb = { users: [], resumes: [] };
    await fs.writeFile(DB_FILE, JSON.stringify(initialDb, null, 2), "utf8");
  }
}

async function readDb() {
  const raw = await fs.readFile(DB_FILE, "utf8");
  return JSON.parse(raw);
}

async function writeDb(nextDb) {
  await fs.writeFile(DB_FILE, JSON.stringify(nextDb, null, 2), "utf8");
}

function sanitizeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

function getOAuthRedirect(route) {
  return `${FRONTEND_URL}/login?oauth=${route}`;
}

async function upsertOAuthUser({ provider, providerId, email, name }) {
  const db = await readDb();
  let user = db.users.find((u) => u.provider === provider && u.providerId === providerId);

  if (!user && email) {
    user = db.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
  }

  if (!user) {
    user = {
      id: randomUUID(),
      name: name || "OAuth User",
      email: email || `${provider}-${providerId}@local.user`,
      provider,
      providerId,
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
  } else {
    user.provider = provider;
    user.providerId = providerId;
    if (name) user.name = name;
    if (email) user.email = email.toLowerCase();
  }

  await writeDb(db);
  return sanitizeUser(user);
}

// ── Middleware ─────────────────────────────────────────────────────────────────

app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: "5mb" }));
app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax" },
  })
);
app.use(passport.initialize());
app.use(passport.session());

// ── Passport ───────────────────────────────────────────────────────────────────

passport.serializeUser((user, done) => { done(null, user.id); });

passport.deserializeUser(async (id, done) => {
  try {
    const db = await readDb();
    const user = db.users.find((u) => u.id === id);
    done(null, user ? sanitizeUser(user) : false);
  } catch (error) {
    done(error);
  }
});

const googleConfigured = Boolean(process.env.GOOGLE_CLIENT_ID) && Boolean(process.env.GOOGLE_CLIENT_SECRET);
const githubConfigured = Boolean(process.env.GITHUB_CLIENT_ID) && Boolean(process.env.GITHUB_CLIENT_SECRET);

if (googleConfigured) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || "http://localhost:4000/api/auth/google/callback",
      },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const user = await upsertOAuthUser({
            provider: "google",
            providerId: profile.id,
            email: profile.emails?.[0]?.value,
            name: profile.displayName,
          });
          done(null, user);
        } catch (error) { done(error); }
      }
    )
  );
}

if (githubConfigured) {
  passport.use(
    new GitHubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: process.env.GITHUB_CALLBACK_URL || "http://localhost:4000/api/auth/github/callback",
      },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const user = await upsertOAuthUser({
            provider: "github",
            providerId: profile.id,
            email: profile.emails?.[0]?.value,
            name: profile.displayName || profile.username,
          });
          done(null, user);
        } catch (error) { done(error); }
      }
    )
  );
}

// ── Health ─────────────────────────────────────────────────────────────────────

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "resume-backend",
    gemini: Boolean(process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.startsWith("AIzaSyDemo")),
  });
});

// ── Auth routes ────────────────────────────────────────────────────────────────

app.get("/api/auth/me", (req, res) => { res.json({ user: req.user ?? null }); });

app.post("/api/auth/logout", (req, res) => {
  req.logout(() => {
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ ok: true });
    });
  });
});

app.get("/api/auth/google", (req, res, next) => {
  if (!googleConfigured) return res.redirect(getOAuthRedirect("google_not_configured"));
  return passport.authenticate("google", { scope: ["profile", "email"] })(req, res, next);
});

app.get(
  "/api/auth/google/callback",
  (req, res, next) => {
    if (!googleConfigured) return res.redirect(getOAuthRedirect("google_not_configured"));
    return passport.authenticate("google", { failureRedirect: getOAuthRedirect("google_failed") })(req, res, next);
  },
  (_req, res) => { res.redirect(`${FRONTEND_URL}/dashboard`); }
);

app.get("/api/auth/github", (req, res, next) => {
  if (!githubConfigured) return res.redirect(getOAuthRedirect("github_not_configured"));
  return passport.authenticate("github", { scope: ["user:email"] })(req, res, next);
});

app.get(
  "/api/auth/github/callback",
  (req, res, next) => {
    if (!githubConfigured) return res.redirect(getOAuthRedirect("github_not_configured"));
    return passport.authenticate("github", { failureRedirect: getOAuthRedirect("github_failed") })(req, res, next);
  },
  (_req, res) => { res.redirect(`${FRONTEND_URL}/dashboard`); }
);

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required." });
  }
  const db = await readDb();
  const existingUser = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (existingUser) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }
  const hashedPassword = await bcrypt.hash(String(password), BCRYPT_ROUNDS);
  const user = {
    id: randomUUID(),
    name: String(name),
    email: String(email).toLowerCase(),
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  await writeDb(db);
  req.login(sanitizeUser(user), (error) => {
    if (error) return res.status(500).json({ message: "Registration succeeded but session failed." });
    return res.status(201).json({ user: sanitizeUser(user) });
  });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }
  const db = await readDb();
  const user = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  const passwordMatch = user?.password ? await bcrypt.compare(String(password), user.password) : false;
  if (!user || !passwordMatch) {
    return res.status(401).json({ message: "Invalid email or password." });
  }
  req.login(sanitizeUser(user), (error) => {
    if (error) return res.status(500).json({ message: "Login failed due to session error." });
    return res.json({ user: sanitizeUser(user) });
  });
});

// ── Resume routes ──────────────────────────────────────────────────────────────

async function extractResumeText(filePath, mimetype, originalName) {
  try {
    if (mimetype === "application/pdf" || originalName.toLowerCase().endsWith(".pdf")) {
      const buffer = await fs.readFile(filePath);
      const uint8 = new Uint8Array(buffer);
      const doc = await getDocument({ data: uint8, useSystemFonts: true }).promise;
      let text = "";
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map((item) => item.str).join(" ") + "\n";
      }
      return text.trim() || "";
    }
    if (
      mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      originalName.toLowerCase().endsWith(".docx")
    ) {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value || "";
    }
    return await fs.readFile(filePath, "utf8");
  } catch (err) {
    console.error("[extract] Could not extract text:", err.message);
    return `[Could not extract text from: ${originalName}]`;
  }
}

app.post("/api/resumes", upload.single("resume"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Resume file is required." });
  }
  const filePath = path.join(UPLOADS_DIR, req.file.filename);
  const resumeText = await extractResumeText(filePath, req.file.mimetype, req.file.originalname);
  console.log(`[upload] Extracted ${resumeText.length} chars from "${req.file.originalname}"`);

  const jobDescription = req.body?.jobDescription || "";
  if (jobDescription) console.log(`[upload] JD provided (${jobDescription.length} chars) — doing targeted analysis`);

  const analysis = await analyzeResume(resumeText, jobDescription);

  const db = await readDb();
  const resume = {
    id: randomUUID(),
    fileName: req.file.originalname,
    storedFileName: req.file.filename,
    mimetype: req.file.mimetype,
    uploadDate: new Date().toISOString(),
    atsScore: analysis.score,
    status: "completed",
    analysis,
    // Store extracted text for downstream AI features
    resumeTextSnippet: resumeText.substring(0, 3000),
  };
  db.resumes.unshift(resume);
  await writeDb(db);
  return res.status(201).json({ resume });
});

app.get("/api/resumes", async (_req, res) => {
  const db = await readDb();
  res.json({ resumes: db.resumes });
});

app.get("/api/resumes/:id/download", async (req, res) => {
  const db = await readDb();
  const resume = db.resumes.find((r) => r.id === req.params.id);
  if (!resume || !resume.storedFileName) {
    return res.status(404).json({ message: "Resume file not found." });
  }
  const filePath = path.join(UPLOADS_DIR, resume.storedFileName);
  try { await fs.access(filePath); } catch {
    return res.status(404).json({ message: "File no longer exists on disk." });
  }
  res.download(filePath, resume.fileName);
});

app.get("/api/resumes/:id/report", async (req, res) => {
  const db = await readDb();
  const resume = db.resumes.find((r) => r.id === req.params.id);
  if (!resume) return res.status(404).json({ message: "Resume not found." });
  const report = {
    fileName: resume.fileName,
    uploadDate: resume.uploadDate,
    atsScore: resume.atsScore,
    analysis: resume.analysis,
  };
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Content-Disposition", `attachment; filename="ats-report-${resume.fileName}.json"`);
  res.json(report);
});

// ── AI Feature Routes ─────────────────────────────────────────────────────────

/**
 * POST /api/cover-letter
 * Body: { jobTitle, companyName, jobDescription?, tone, length, resumeId? }
 */
app.post("/api/cover-letter", async (req, res) => {
  const { jobTitle, companyName, jobDescription, tone, length, resumeId } = req.body ?? {};

  if (!jobTitle || !companyName) {
    return res.status(400).json({ message: "jobTitle and companyName are required." });
  }

  let resumeText = "";
  if (resumeId) {
    const db = await readDb();
    const resume = db.resumes.find((r) => r.id === resumeId);
    if (resume?.resumeTextSnippet) resumeText = resume.resumeTextSnippet;
  }

  try {
    const letter = await generateCoverLetter({
      jobTitle,
      companyName,
      jobDescription: jobDescription || "",
      tone: tone || "professional",
      length: length || "standard",
      resumeText,
    });
    res.json({ coverLetter: letter });
  } catch (error) {
    console.error("[cover-letter] Error:", error.message);
    res.status(500).json({ message: "Failed to generate cover letter." });
  }
});

/**
 * POST /api/rewrite-resume
 * Body: { resumeId?, resumeText?, jobDescription? }
 */
app.post("/api/rewrite-resume", async (req, res) => {
  const { resumeId, resumeText: bodyText, jobDescription } = req.body ?? {};

  let resumeText = bodyText || "";
  if (resumeId && !resumeText) {
    const db = await readDb();
    const resume = db.resumes.find((r) => r.id === resumeId);
    if (resume?.resumeTextSnippet) resumeText = resume.resumeTextSnippet;
  }

  if (!resumeText) {
    return res.status(400).json({ message: "resumeId or resumeText is required." });
  }

  try {
    const result = await rewriteResume({ resumeText, jobDescription: jobDescription || "" });
    res.json(result);
  } catch (error) {
    console.error("[rewrite] Error:", error.message);
    res.status(500).json({ message: "Failed to generate rewrite suggestions." });
  }
});

/**
 * POST /api/jd-match
 * Body: { resumeId?, resumeText?, jobDescription, role?, seniority? }
 */
app.post("/api/jd-match", async (req, res) => {
  const { resumeId, resumeText: bodyText, jobDescription, role, seniority } = req.body ?? {};

  if (!jobDescription) {
    return res.status(400).json({ message: "jobDescription is required." });
  }

  let resumeText = bodyText || "";
  if (resumeId && !resumeText) {
    const db = await readDb();
    const resume = db.resumes.find((r) => r.id === resumeId);
    if (resume?.resumeTextSnippet) resumeText = resume.resumeTextSnippet;
  }

  if (!resumeText) {
    return res.status(400).json({ message: "resumeId or resumeText is required." });
  }

  try {
    const result = await analyzeJDMatch({ resumeText, jobDescription, role, seniority });
    res.json(result);
  } catch (error) {
    console.error("[jd-match] Error:", error.message);
    res.status(500).json({ message: "Failed to analyze JD match." });
  }
});

// ── LinkedIn Profile Analyzer ──────────────────────────────────────────────────
app.post("/api/linkedin-analyze", async (req, res) => {
  const { linkedinUrl, resumeId } = req.body ?? {};
  if (!linkedinUrl) return res.status(400).json({ message: "linkedinUrl is required." });

  let resumeText = "";
  if (resumeId) {
    const db = await readDb();
    const resume = db.resumes.find(r => r.id === resumeId);
    if (resume?.resumeTextSnippet) resumeText = resume.resumeTextSnippet;
  }

  try {
    const result = await analyzeLinkedInProfile({ linkedinUrl, resumeText });
    res.json(result);
  } catch (err) {
    console.error("[linkedin] Error:", err.message);
    res.status(500).json({ message: "LinkedIn analysis failed." });
  }
});

// ── GitHub Profile Analyzer ────────────────────────────────────────────────────
app.post("/api/github-analyze", async (req, res) => {
  const { githubUrl, resumeId, jobDescription } = req.body ?? {};
  if (!githubUrl) return res.status(400).json({ message: "githubUrl is required." });

  let resumeText = "";
  if (resumeId) {
    const db = await readDb();
    const resume = db.resumes.find(r => r.id === resumeId);
    if (resume?.resumeTextSnippet) resumeText = resume.resumeTextSnippet;
  }

  try {
    const result = await analyzeGitHubProjects({ githubUrl, resumeText, jobDescription: jobDescription || "" });
    res.json(result);
  } catch (err) {
    console.error("[github] Error:", err.message);
    res.status(500).json({ message: "GitHub analysis failed." });
  }
});

// ── Start server ───────────────────────────────────────────────────────────────

ensureStorage().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Backend running on http://localhost:${PORT}`);
    console.log(`   Gemini AI: ${process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.startsWith("AIzaSyDemo") ? "✅ Connected" : "⚠️  Using mock (add GEMINI_API_KEY to .env)"}`);
    console.log(`   Frontend:  ${FRONTEND_URL}\n`);
  });
});
