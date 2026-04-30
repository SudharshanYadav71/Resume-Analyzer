const GEMINI_MODEL = "gemini-1.5-flash";

// ── Role Detection ─────────────────────────────────────────────────────────────
// Auto-detects role from JD text (or resume if no JD). Never assumes a default.

function detectRoleFromText(lowerText) {
  const roleMap = [
    { keywords: ["react", "vue", "angular", "frontend", "next.js", "tailwind", "svelte"], role: "Frontend Developer" },
    { keywords: ["node.js", "express", "django", "fastapi", "spring", "backend", "microservices", "flask"], role: "Backend Developer" },
    { keywords: ["machine learning", "tensorflow", "pytorch", "pandas", "data science", "nlp", "deep learning", "scikit"], role: "Data Scientist" },
    { keywords: ["figma", "ux design", "ui design", "wireframe", "prototype", "user research", "sketch"], role: "UI/UX Designer" },
    { keywords: ["docker", "kubernetes", "terraform", "ci/cd", "devops", "ansible", "jenkins", "pipeline"], role: "DevOps Engineer" },
    { keywords: ["product manager", "roadmap", "stakeholder", "okr", "sprint planning", "product owner"], role: "Product Manager" },
    { keywords: ["marketing", "seo", "google ads", "campaign", "content strategy", "crm", "hubspot"], role: "Marketing Manager" },
    { keywords: ["financial analyst", "forecasting", "dcf", "bloomberg", "gaap", "excel modeling", "valuation"], role: "Financial Analyst" },
    { keywords: ["nurse", "patient care", "clinical", "icu", "emr", "hipaa", "bls", "acls", "medication"], role: "Nurse" },
    { keywords: ["teacher", "curriculum", "lesson plan", "classroom", "students", "pedagogy", "iep"], role: "Teacher" },
    { keywords: ["sales", "pipeline", "quota", "cold calling", "revenue", "crm", "account manager"], role: "Sales Executive" },
    { keywords: ["hr manager", "recruitment", "talent acquisition", "payroll", "hris", "onboarding", "labor law"], role: "HR Manager" },
    { keywords: ["civil engineer", "structural", "autocad", "construction", "blueprint", "cad"], role: "Civil Engineer" },
    { keywords: ["android", "ios", "flutter", "swift", "kotlin", "react native", "mobile app"], role: "Mobile Developer" },
    { keywords: ["aws", "azure", "gcp", "cloud architect", "s3", "lambda", "ec2", "cloud infrastructure"], role: "Cloud Engineer" },
    { keywords: ["security", "penetration testing", "firewall", "siem", "vulnerability", "soc", "cybersecurity"], role: "Security Engineer" },
    { keywords: ["data engineer", "spark", "kafka", "airflow", "etl", "data pipeline", "databricks"], role: "Data Engineer" },
    { keywords: ["blockchain", "solidity", "smart contract", "web3", "ethereum", "defi"], role: "Blockchain Developer" },
    { keywords: ["fullstack", "full-stack", "full stack", "mern", "mean stack", "lamp stack"], role: "Full Stack Developer" },
    { keywords: ["python", "java", "c++", "software engineer", "algorithms", "data structures", "backend"], role: "Software Engineer" },
  ];

  for (const { keywords, role } of roleMap) {
    const matches = keywords.filter(k => lowerText.includes(k));
    if (matches.length >= 2) return role;
  }
  // Single-match fallback
  for (const { keywords, role } of roleMap) {
    if (keywords.some(k => lowerText.includes(k))) return role;
  }
  return "Software Professional";
}

// ── Role-Specific Keyword Pools ────────────────────────────────────────────────

function getKeywordsForRole(role) {
  const pools = {
    "Frontend Developer":   ["react", "vue", "angular", "typescript", "next.js", "tailwind", "webpack", "css", "html", "redux", "figma", "jest", "storybook", "accessibility", "responsive design"],
    "Backend Developer":    ["node.js", "express", "python", "django", "java", "spring", "postgresql", "mongodb", "redis", "rest api", "graphql", "docker", "microservices", "sql", "caching"],
    "Full Stack Developer":  ["react", "node.js", "typescript", "postgresql", "mongodb", "rest api", "docker", "git", "css", "html", "express", "next.js", "redis", "ci/cd", "testing"],
    "Software Engineer":    ["python", "java", "git", "rest api", "algorithms", "data structures", "agile", "code review", "testing", "microservices", "docker", "sql", "ci/cd", "linux", "design patterns"],
    "Data Scientist":       ["python", "sql", "machine learning", "tensorflow", "pytorch", "pandas", "tableau", "power bi", "statistics", "numpy", "scikit-learn", "jupyter", "r", "data visualization", "nlp"],
    "Data Engineer":        ["python", "sql", "spark", "kafka", "airflow", "etl", "aws", "databricks", "snowflake", "hadoop", "dbt", "data pipeline", "postgresql", "docker", "git"],
    "DevOps Engineer":      ["docker", "kubernetes", "aws", "terraform", "ansible", "ci/cd", "linux", "github actions", "prometheus", "jenkins", "helm", "bash", "monitoring", "nginx", "security"],
    "Cloud Engineer":       ["aws", "azure", "gcp", "terraform", "kubernetes", "docker", "iam", "s3", "lambda", "vpc", "cloudformation", "ci/cd", "linux", "networking", "security"],
    "Mobile Developer":     ["android", "ios", "flutter", "swift", "kotlin", "react native", "xcode", "firebase", "rest api", "git", "ui design", "app store", "testing", "performance", "jetpack compose"],
    "UI/UX Designer":       ["figma", "sketch", "wireframing", "prototyping", "user research", "usability testing", "adobe xd", "design systems", "accessibility", "interaction design", "information architecture", "css", "html", "a/b testing", "personas"],
    "Security Engineer":    ["penetration testing", "siem", "firewall", "vulnerability", "soc", "owasp", "iam", "encryption", "incident response", "network security", "python", "linux", "splunk", "zero trust", "compliance"],
    "Product Manager":      ["roadmap", "agile", "scrum", "okr", "stakeholder", "user stories", "jira", "a/b testing", "analytics", "prioritization", "go-to-market", "product strategy", "customer discovery", "kpi", "cross-functional"],
    "Marketing Manager":    ["seo", "google ads", "crm", "content strategy", "a/b testing", "email marketing", "social media", "analytics", "hubspot", "campaigns", "conversion rate", "roi", "brand", "copywriting", "market research"],
    "Financial Analyst":    ["excel", "dcf", "bloomberg", "gaap", "forecasting", "financial modeling", "sql", "power bi", "variance analysis", "p&l", "budgeting", "valuation", "ifrs", "pivot tables", "vba"],
    "HR Manager":           ["hris", "talent acquisition", "payroll", "labor law", "performance management", "onboarding", "compensation", "workday", "adp", "recruiting", "employee relations", "benefits", "dei", "organizational development", "succession planning"],
    "Sales Executive":      ["crm", "salesforce", "pipeline", "quota", "cold calling", "negotiation", "lead generation", "account management", "revenue", "b2b", "outbound", "closing", "prospecting", "customer success", "forecasting"],
    "Teacher":              ["curriculum", "lesson plan", "classroom management", "differentiation", "assessment", "iep", "google classroom", "canvas", "student engagement", "formative assessment", "standards-aligned", "collaboration", "technology integration", "parent communication", "data-driven"],
    "Nurse":                ["patient assessment", "emr", "iv therapy", "hipaa", "bls", "acls", "wound care", "medication administration", "icu", "epic", "patient education", "triage", "vital signs", "charting", "teamwork"],
    "Civil Engineer":       ["autocad", "structural analysis", "construction management", "blueprint", "cad", "project management", "site inspection", "concrete", "steel", "revit", "gis", "cost estimation", "safety", "sustainability", "codes"],
    "Blockchain Developer": ["solidity", "ethereum", "web3", "smart contracts", "defi", "nft", "truffle", "hardhat", "react", "node.js", "cryptography", "ipfs", "gas optimization", "auditing", "typescript"],
  };
  return pools[role] || pools["Software Engineer"];
}

// ── Gemini API helper ─────────────────────────────────────────────────────────

async function callGemini(prompt, maxTokens = 2048, temperature = 0.2) {
  const apiKey = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature, maxOutputTokens: maxTokens },
    }),
  });
  if (!response.ok) throw new Error(`Gemini HTTP ${response.status}`);
  const data = await response.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new Error("Empty Gemini response");
  return raw;
}

// ── Main Analysis ─────────────────────────────────────────────────────────────

export async function analyzeResume(resumeText, jobDescription = "") {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.startsWith("AIzaSyDemo")) {
    console.log("[analysis] No real GEMINI_API_KEY — returning intelligent mock");
    return mockAnalysis(resumeText, jobDescription);
  }

  // Step 1: Role detection — always from JD first, then resume
  const sourceForRoleDetection = (jobDescription || resumeText).substring(0, 2000);
  const roleDetectionPrompt = `From the text below, extract ONLY these fields and return as valid JSON (no markdown):
{ "title": "<exact job title>", "industry": "<industry>", "level": "<Intern|Junior|Mid|Senior|Lead|Manager|Director>", "roleCategory": "<Technical|Creative|Managerial|Clinical|Analytical>" }
Do NOT assume Software Engineer. Detect the actual role.
Text: ${sourceForRoleDetection}`;

  let detectedRole = { title: "Software Professional", industry: "Tech", level: "Mid", roleCategory: "Technical" };
  try {
    const roleRaw = await callGemini(roleDetectionPrompt, 256, 0.1);
    const roleCleaned = roleRaw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
    detectedRole = JSON.parse(roleCleaned);
    console.log(`[analysis] Detected role: ${detectedRole.title} | ${detectedRole.industry} | ${detectedRole.level}`);
  } catch (e) {
    console.warn("[analysis] Role detection failed, using text-based fallback:", e.message);
    const lower = (jobDescription || resumeText).toLowerCase();
    detectedRole.title = detectRoleFromText(lower);
  }

  // Step 2: Full ATS analysis with role context
  const roleContext = `Target Role: ${detectedRole.title} | Industry: ${detectedRole.industry} | Level: ${detectedRole.level} | Category: ${detectedRole.roleCategory}`;
  const jdSection = jobDescription
    ? `Job Description to match against:\n${jobDescription.substring(0, 2000)}\n\nIMPORTANT: Extract ALL keywords from this JD. Score the resume specifically against this JD.`
    : "No JD provided. Analyze the resume on its own merit for the detected role.";

  const prompt = `You are an expert ATS Resume Analyzer trained on Workday, Greenhouse, Lever, Taleo, iCIMS.
${roleContext}
${jdSection}

Analyze the resume for the detected role. Return ONLY valid JSON (no markdown):
{
  "score": <weighted ATS score 0-100>,
  "accuracy": <resume quality score 0-100>,
  "precision": <% of listed skills relevant to role 0-100>,
  "recall": <% of expected role keywords present 0-100>,
  "f1Score": <2*precision*recall/(precision+recall) 0-100>,
  "categoryScores": { "keywordMatch": <0-100>, "formatting": <0-100>, "workExperience": <0-100>, "skillsAlignment": <0-100>, "summaryBranding": <0-100>, "educationMatch": <0-100> },
  "keywords": [<top 10 role-specific keywords FOUND in resume>],
  "missing": [<top 8 critical role-specific keywords MISSING>],
  "quickFixes": [<6 specific, role-aware actionable improvements>],
  "sections": {
    "contact": { "score": <0-100>, "feedback": "<sentence>" },
    "experience": { "score": <0-100>, "feedback": "<sentence>" },
    "education": { "score": <0-100>, "feedback": "<sentence>" },
    "skills": { "score": <0-100>, "feedback": "<sentence>" },
    "formatting": { "score": <0-100>, "feedback": "<sentence>" }
  },
  "summary": "<3-4 sentence role-specific ATS assessment>",
  "detectedRole": "${detectedRole.title}",
  "industry": "${detectedRole.industry}",
  "seniorityLevel": "${detectedRole.level}",
  "experienceYears": <number>,
  "topStrengths": [<3 specific strengths for this role>],
  "missingSkillDetails": [
    { "skill": "<name>", "importance": "<high|medium|low>", "reason": "<why critical for ${detectedRole.title}>", "suggestedPlacement": "<Skills|Summary|Experience>" }
  ],
  "formattingIssues": [<ATS formatting problems, empty if none>],
  "optimizedSummary": "<rewritten summary with top ${detectedRole.title} ATS keywords>",
  "keywordComparison": [{ "keyword": "<kw>", "found": <bool>, "importance": "<high|medium|low>" }],
  "rating": "<Excellent|Good|Average|Poor>",
  "ratingReason": "<one sentence>"
}
Scoring: keywordMatch×0.40 + formatting×0.20 + workExperience×0.20 + skillsAlignment×0.10 + summaryBranding×0.05 + educationMatch×0.05

Resume:
${resumeText.substring(0, 3000)}`;

  try {
    const rawText = await callGemini(prompt, 2048, 0.2);
    const cleaned = rawText.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
    const parsed = JSON.parse(cleaned);
    if (!parsed.f1Score && parsed.precision && parsed.recall) {
      const p = parsed.precision / 100, r = parsed.recall / 100;
      parsed.f1Score = p + r > 0 ? Math.round((2 * p * r) / (p + r) * 100) : 0;
    }
    return parsed;
  } catch (error) {
    console.error("[analysis] Gemini failed:", error.message);
    return mockAnalysis(resumeText, jobDescription);
  }
}


export async function generateCoverLetter({ jobTitle, companyName, jobDescription, tone, length, resumeText }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.startsWith("AIzaSyDemo")) return mockCoverLetter({ jobTitle, companyName, tone });

  const lengthGuide = { brief: "100-120 words", standard: "250-300 words", detailed: "400-450 words" };
  const toneGuide = {
    professional: "formal and polished",
    confident: "bold, direct, assertive",
    friendly: "warm, personable, conversational",
    creative: "distinctive voice with a memorable opening",
  };

  const prompt = `Write a compelling cover letter.
Job Title: ${jobTitle} | Company: ${companyName}
Tone: ${toneGuide[tone] || toneGuide.professional} | Length: ${lengthGuide[length] || lengthGuide.standard}
${jobDescription ? `Job Description: ${jobDescription.substring(0, 800)}` : ""}
${resumeText ? `Candidate Resume: ${resumeText.substring(0, 600)}` : ""}

Write ONLY the cover letter text. Start with "Dear Hiring Manager," end with "Sincerely,\\n[Your Name]". ATS-optimized, impactful, personalized.`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
      }),
    });
    if (!response.ok) return mockCoverLetter({ jobTitle, companyName, tone });
    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || mockCoverLetter({ jobTitle, companyName, tone });
  } catch {
    return mockCoverLetter({ jobTitle, companyName, tone });
  }
}

export async function rewriteResume({ resumeText, jobDescription }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.startsWith("AIzaSyDemo")) return mockRewriteSuggestions();

  const prompt = `You are an expert resume writer. Analyze this resume and provide 5-8 specific improvement suggestions.
Return ONLY valid JSON:
{
  "beforeScore": <estimated current ATS score 0-100>,
  "afterScore": <projected score after all suggestions 0-100>,
  "suggestions": [
    { "id": "<string>", "section": "<section>", "original": "<exact original text>", "improved": "<improved version>", "reason": "<why better>", "impact": "<high|medium|low>" }
  ]
}
Focus on: quantifying achievements, stronger action verbs, keyword optimization, ATS compatibility.
Resume: ${resumeText.substring(0, 2000)}
${jobDescription ? `Target JD: ${jobDescription.substring(0, 600)}` : ""}`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 2048 },
      }),
    });
    if (!response.ok) return mockRewriteSuggestions();
    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return mockRewriteSuggestions();
    return JSON.parse(rawText.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim());
  } catch {
    return mockRewriteSuggestions();
  }
}

export async function analyzeJDMatch({ resumeText, jobDescription, role, seniority }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.startsWith("AIzaSyDemo")) return mockJDMatch();

  const prompt = `You are an ATS specialist. Analyze how well this resume matches the job description.
Return ONLY valid JSON:
{
  "matchScore": <0-100>,
  "keywordsMatched": <count>,
  "keywordsMissing": <count>,
  "keywordsPartial": <count>,
  "matchedSkills": [<skills in both>],
  "missingSkills": [<skills in JD but not resume>],
  "partialMatches": [{ "skill": "<skill>", "note": "<why partial>" }],
  "keywordComparison": [{ "keyword": "<kw>", "inResume": "<found|missing|weak>", "resumeMentions": <n>, "inJD": "<required|preferred|optional>", "note": "<optional>" }],
  "recommendation": "<3-4 sentence actionable recommendation>"
}
Role: ${role || "Not specified"} | Seniority: ${seniority || "Mid"}
Resume: ${resumeText.substring(0, 1500)}
JD: ${jobDescription.substring(0, 1500)}`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 2048 },
      }),
    });
    if (!response.ok) return mockJDMatch();
    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return mockJDMatch();
    return JSON.parse(rawText.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim());
  } catch {
    return mockJDMatch();
  }
}

// ── Mock fallbacks ──────────────────────────────────────────────────────────────

function mockAnalysis(resumeText = "", jobDescription = "") {
  const sourceText = jobDescription || resumeText;
  const lower = resumeText.toLowerCase();
  const words = resumeText.split(/\s+/).filter(Boolean).length;

  // Auto-detect role from JD first, then resume
  const detectedRole = detectRoleFromText((jobDescription || resumeText).toLowerCase());
  const ALL_KEYWORDS = getKeywordsForRole(detectedRole);

  // Scan resume text for matches
  const foundKeywords = ALL_KEYWORDS.filter(kw => lower.includes(kw));
  const missingKeywords = ALL_KEYWORDS.filter(kw => !lower.includes(kw));

  // Pick top found (up to 12) and top missing (up to 10)
  const keywords = foundKeywords.slice(0, 12).map(k =>
    k.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
  );
  const missingPool = missingKeywords.slice(0, 10);

  // Compute scores based on actual keyword coverage
  const keywordCoverage = Math.round((foundKeywords.length / ALL_KEYWORDS.length) * 100);
  const base = Math.min(90, Math.max(35, Math.floor(40 + keywordCoverage * 0.5 + words / 80)));
  const kwMatch    = Math.min(99, keywordCoverage + 10);
  const formatting = Math.min(99, base + 12);
  const workExp    = Math.min(99, Math.floor(base * 0.96));
  const skillsAl   = Math.min(99, Math.floor(base * 0.88));
  const summBrand  = Math.min(99, Math.floor(base * 0.82));
  const eduMatch   = Math.min(99, base + 8);
  const score      = Math.round(kwMatch*0.40 + formatting*0.20 + workExp*0.20 + skillsAl*0.10 + summBrand*0.05 + eduMatch*0.05);
  const precision  = Math.min(99, Math.floor(kwMatch * 0.95));
  const recall     = Math.min(99, Math.floor(keywordCoverage * 0.85 + 5));
  const f1Score    = precision + recall > 0 ? Math.round((2 * (precision/100) * (recall/100)) / ((precision/100) + (recall/100)) * 100) : 0;
  const accuracy   = Math.floor((score + precision) / 2);
  const rating     = score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 50 ? "Average" : "Poor";

  return {
    score, accuracy, precision, recall, f1Score,
    categoryScores: { keywordMatch: kwMatch, formatting, workExperience: workExp, skillsAlignment: skillsAl, summaryBranding: summBrand, educationMatch: eduMatch },
    keywords: keywords.length > 0 ? keywords : ["JavaScript", "HTML", "CSS", "Git"],
    missing:  missingPool.slice(0, 8).map(k => k.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")),
    quickFixes: [
      ...(missingPool.length > 0
        ? [`Add these missing keywords to your Skills section: ${missingPool.slice(0, 3).map(k => k.charAt(0).toUpperCase() + k.slice(1)).join(", ")}`]
        : ["Your keyword coverage looks solid — focus on quantifying achievements."]),
      "Quantify every achievement — add numbers, %, $ to bullet points",
      "Add a dedicated Skills section listing all technical tools explicitly",
      "Rewrite your summary using job-title keywords from target JDs",
      "Use strong action verbs: Led, Architected, Optimized, Delivered, Reduced",
      "Add GitHub profile link and LinkedIn URL in the contact section",
    ],
    sections: {
      contact:    { score: Math.min(99, score+14), feedback: "Add LinkedIn URL and GitHub profile link for completeness." },
      experience: { score,                          feedback: "Quantify achievements — add team size, revenue impact, performance gains." },
      education:  { score: Math.min(99, score+10), feedback: "Education section is adequate; add graduation year if missing." },
      skills:     { score: Math.max(30, score-8),  feedback: missingPool.length > 0 ? `Add missing skills: ${missingPool.slice(0,3).join(", ")}.` : "Skills section looks comprehensive." },
      formatting: { score: Math.min(99, score+8),  feedback: "Avoid tables/columns — use simple bullet points and standard section headings." },
    },
    summary: `ATS Score: ${score}/100 for ${detectedRole}. Found ${foundKeywords.length} matching keywords from a pool of ${ALL_KEYWORDS.length}. Precision ${precision}/100 — listed skills are relevant. Recall ${recall}/100 — ${missingPool.length} important ${detectedRole} keywords missing. F1 Score ${f1Score}/100. Priority: add ${missingPool.slice(0,3).join(", ")} to immediately boost recall.`,
    detectedRole,
    experienceYears: Math.max(1, Math.floor(words / 200)),
    topStrengths: [
      foundKeywords.length > 5 ? `${foundKeywords.length} recognized keywords found in resume` : "Core skills present",
      "Work history follows reverse chronological order",
      "Education section is complete",
    ],
    missingSkillDetails: missingPool.slice(0, 8).map((skill, i) => {
      const importance = i < 3 ? "high" : i < 6 ? "medium" : "low";
      const reasonMap = {
        "docker":        "Expected in 80%+ of software engineering JDs.",
        "aws":           "Cloud platform experience required at most companies.",
        "ci/cd":         "DevOps practices increasingly required for all devs.",
        "kubernetes":    "Valued for backend and senior-level roles.",
        "graphql":       "Common in modern full-stack job descriptions.",
        "jest":          "Testing skills signal code quality and professionalism.",
        "cypress":       "End-to-end testing demanded by quality-focused teams.",
        "terraform":     "Infrastructure-as-code valued for DevOps-adjacent roles.",
        "redis":         "Caching knowledge is a differentiator for backend roles.",
        "typescript":    "Strongly typed JavaScript is now industry standard.",
        "python":        "Versatile language used across backend, ML, and scripting.",
        "postgresql":    "Most commonly required SQL database in tech roles.",
        "mongodb":       "Popular NoSQL database in full-stack and cloud roles.",
      };
      return {
        skill: skill.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
        importance,
        reason: reasonMap[skill] || `Important skill for modern ${importance}-priority roles.`,
        suggestedPlacement: i < 3 ? "Skills" : "Experience",
      };
    }),
    formattingIssues: [],
    optimizedSummary: `Results-driven Software Engineer with ${Math.max(1, Math.floor(words/200))}+ years of experience${foundKeywords.length > 0 ? ` in ${foundKeywords.slice(0,3).map(k => k.charAt(0).toUpperCase()+k.slice(1)).join(", ")}` : ""}. Proven track record delivering high-impact features, optimizing system performance, and collaborating in Agile environments. Seeking to leverage expertise in REST APIs and CI/CD pipelines to drive engineering excellence.`,
    keywordComparison: ALL_KEYWORDS.slice(0, 12).map(kw => ({
      keyword: kw.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
      found: lower.includes(kw),
      importance: ["react", "typescript", "node.js", "python", "aws", "docker"].includes(kw) ? "high" : "medium",
    })),
    rating,
    ratingReason: `Score of ${score}/100 — ${foundKeywords.length} of ${ALL_KEYWORDS.length} keywords found (${keywordCoverage}% coverage). ${rating === "Excellent" ? "Strong keyword coverage and formatting." : rating === "Good" ? "Minor keyword gaps but solid structure." : rating === "Average" ? "Significant missing keywords — add cloud and DevOps skills." : "Major gaps in keywords, formatting, and content — consider a rewrite."}`,
  };
}

function mockCoverLetter({ jobTitle, companyName }) {
  return `Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle || "Software Engineer"} position at ${companyName || "your company"}. With proven experience building scalable web applications using React, TypeScript, and Node.js, I am excited to contribute to your engineering team.

In my current role, I led the development of customer-facing features serving 50,000+ daily users, reducing load times by 40% through performance optimization. I collaborated cross-functionally with design and product teams to ship high-quality solutions in agile sprints, while maintaining 99.9% uptime across production systems.

What excites me most about ${companyName || "your company"} is your commitment to engineering excellence and impactful products. I am confident my background aligns with the technical and collaborative demands of this role, and I would welcome the opportunity to bring that value to your team.

Thank you for your time and consideration. I look forward to discussing how I can contribute.

Sincerely,
[Your Name]`;
}

function mockRewriteSuggestions() {
  return {
    beforeScore: 58,
    afterScore: 81,
    suggestions: [
      {
        id: "1", section: "Professional Summary",
        original: "Experienced software developer with knowledge in various technologies.",
        improved: "Results-driven Software Engineer with 5+ years delivering scalable React and Node.js applications for 50K+ users, achieving 40% faster load times and 99.9% uptime.",
        reason: "Adds metrics, specific technologies, and ATS keywords.", impact: "high",
      },
      {
        id: "2", section: "Work Experience",
        original: "Worked on developing new features for the application.",
        improved: "Led development of 12 high-impact product features, increasing user engagement by 35% and reducing support tickets by 20% through improved UX.",
        reason: "Quantifies impact with numbers and strong action verbs.", impact: "high",
      },
      {
        id: "3", section: "Skills",
        original: "JavaScript, React, HTML, CSS",
        improved: "Frontend: React.js, TypeScript, Next.js, Tailwind CSS | Backend: Node.js, Express, PostgreSQL, MongoDB | DevOps: Docker, AWS, GitHub Actions CI/CD",
        reason: "Organized categories, adds missing high-priority keywords Docker/AWS/CI-CD.", impact: "high",
      },
    ],
  };
}

function mockJDMatch() {
  return {
    matchScore: 72,
    keywordsMatched: 18, keywordsMissing: 7, keywordsPartial: 4,
    matchedSkills: ["React", "TypeScript", "Node.js", "REST APIs", "Git", "Agile", "PostgreSQL"],
    missingSkills: ["Docker", "AWS", "GraphQL", "Kubernetes", "Terraform"],
    partialMatches: [
      { skill: "JavaScript", note: "Listed, but JD expects ES2022+ features" },
      { skill: "Testing",    note: "Mentioned Jest, JD requires Cypress for E2E" },
      { skill: "CI/CD",      note: "1 vague mention, JD wants GitHub Actions specifically" },
      { skill: "Cloud",      note: "General mention, JD requires AWS specifically" },
    ],
    keywordComparison: [
      { keyword: "React",      inResume: "found",   resumeMentions: 4, inJD: "required" },
      { keyword: "TypeScript", inResume: "found",   resumeMentions: 3, inJD: "required" },
      { keyword: "Docker",     inResume: "missing", resumeMentions: 0, inJD: "required" },
      { keyword: "AWS",        inResume: "missing", resumeMentions: 0, inJD: "preferred" },
      { keyword: "GraphQL",    inResume: "missing", resumeMentions: 0, inJD: "optional"  },
      { keyword: "Agile",      inResume: "found",   resumeMentions: 2, inJD: "required" },
      { keyword: "CI/CD",      inResume: "weak",    resumeMentions: 1, inJD: "required", note: "Vague mention" },
    ],
    recommendation: "Add Docker and AWS to your Skills section immediately — these are the two highest-priority missing keywords. Reframe your CI/CD experience to specifically mention GitHub Actions. Consider adding a brief Cypress E2E testing example to match the testing requirement.",
  };
}

// ── LinkedIn Profile Analyzer ─────────────────────────────────────────────────

export async function analyzeLinkedInProfile({ linkedinUrl, resumeText = "" }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.startsWith("AIzaSyDemo")) return mockLinkedInAnalysis();

  const prompt = `You are an expert LinkedIn Profile and ATS Optimizer.
Analyze this LinkedIn profile URL and resume for consistency and completeness.

LinkedIn URL: ${linkedinUrl}
Resume Text: ${resumeText.substring(0, 1500)}

Return ONLY valid JSON:
{
  "profileScore": <0-100>,
  "detectedRole": "<role from profile/resume>",
  "consistencyScore": <how well LinkedIn matches resume 0-100>,
  "profileStrengths": [<3-5 things done well>],
  "profileGaps": [
    { "section": "<section>", "issue": "<what's missing>", "fix": "<exact fix>", "priority": "<high|medium|low>" }
  ],
  "missingLinkedInSections": [<e.g. About, Featured, Skills, Recommendations>],
  "keywordsToAdd": [<keywords to add to LinkedIn for better recruiter visibility>],
  "headlineAnalysis": { "current": "<guess or unknown>", "suggested": "<optimized headline>", "reason": "<why>" },
  "summaryAnalysis": { "score": <0-100>, "feedback": "<feedback>", "optimized": "<rewritten about section>" },
  "recruiterTips": [<5 specific tips to appear in more recruiter searches>],
  "resumeVsLinkedIn": [
    { "field": "<field>", "resumeValue": "<value>", "linkedinNote": "<what to check>", "aligned": <true|false> }
  ],
  "overallRecommendation": "<3-4 sentence summary of top actions>"
}`;

  try {
    const raw = await callGemini(prompt, 2048, 0.2);
    return JSON.parse(raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim());
  } catch (err) {
    console.error("[linkedin] Error:", err.message);
    return mockLinkedInAnalysis();
  }
}

// ── GitHub Projects Analyzer ──────────────────────────────────────────────────

export async function analyzeGitHubProjects({ githubUrl, resumeText = "", jobDescription = "" }) {
  const apiKey = process.env.GEMINI_API_KEY;

  const username = githubUrl.replace(/.*github\.com\//, "").replace(/\/.*/, "").trim();
  let githubData = { profile: null, repos: null };
  try {
    const profileRes = await fetch(`https://api.github.com/users/${username}`);
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
    if (profileRes.ok) githubData.profile = await profileRes.json();
    if (reposRes.ok) githubData.repos = await reposRes.json();
  } catch {
    console.warn("[github] Could not fetch GitHub data");
  }

  if (!apiKey || apiKey.startsWith("AIzaSyDemo")) return mockGitHubAnalysis(username, githubData);

  const repoSummary = githubData.repos
    ? githubData.repos.map(r =>
        `${r.name} (${r.language || "unknown"}, ⭐${r.stargazers_count}, ${r.description || "no description"})`
      ).join("\n")
    : "No public repos found";

  const prompt = `You are an expert Technical Recruiter analyzing a GitHub profile.

GitHub Username: ${username}
Public Repos:\n${repoSummary}
Profile Bio: ${githubData.profile?.bio || "Not set"}
Followers: ${githubData.profile?.followers || 0}
Public Repos Count: ${githubData.profile?.public_repos || 0}
Resume Text: ${resumeText.substring(0, 1000)}
Target JD: ${jobDescription.substring(0, 800)}

Return ONLY valid JSON:
{
  "githubScore": <0-100>,
  "detectedTechStack": [<languages from repos>],
  "detectedRole": "<role based on repos>",
  "topProjects": [{ "name": "<repo>", "relevance": "<high|medium|low>", "strength": "<good>", "improvement": "<fix>" }],
  "missingFromResume": [<skills in GitHub but not in resume>],
  "profileWeaknesses": [{ "issue": "<problem>", "fix": "<action>", "priority": "<high|medium|low>" }],
  "readmeScore": <0-100>,
  "portfolioTips": [<5 tips>],
  "keywordsToHighlight": [<tech keywords from repos for resume>],
  "resumeGithubSync": [{ "skill": "<skill>", "inResume": <bool>, "inGithub": <bool>, "action": "<what to do>" }],
  "bioSuggestion": "<optimized bio>",
  "overallRecommendation": "<summary>"
}`;

  try {
    const raw = await callGemini(prompt, 2048, 0.2);
    return JSON.parse(raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim());
  } catch (err) {
    console.error("[github] Error:", err.message);
    return mockGitHubAnalysis(username, githubData);
  }
}

// ── LinkedIn & GitHub Mock Fallbacks ──────────────────────────────────────────

function mockLinkedInAnalysis() {
  return {
    profileScore: 62,
    detectedRole: "Software Engineer",
    consistencyScore: 74,
    profileStrengths: ["Clear job title", "Work history present", "Education listed"],
    profileGaps: [
      { section: "About", issue: "Missing or too short", fix: "Write 3-paragraph About with keywords", priority: "high" },
      { section: "Skills", issue: "Less than 10 skills listed", fix: "Add 15-20 relevant skills for endorsements", priority: "high" },
      { section: "Featured", issue: "No featured projects/posts", fix: "Pin your top GitHub project or article", priority: "medium" },
      { section: "Recommendations", issue: "No recommendations", fix: "Request 2-3 from colleagues/managers", priority: "medium" },
    ],
    missingLinkedInSections: ["Featured", "Certifications", "Volunteer", "Publications"],
    keywordsToAdd: ["Full Stack", "Agile", "REST APIs", "Cloud", "CI/CD"],
    headlineAnalysis: {
      current: "Software Engineer at Company",
      suggested: "Full Stack Engineer | React · Node.js · AWS | Building Scalable Web Apps",
      reason: "Keyword-rich headlines appear in 3x more recruiter searches",
    },
    summaryAnalysis: {
      score: 55,
      feedback: "Too short and lacks keywords recruiters search for",
      optimized: "Results-driven Full Stack Engineer with 4+ years building scalable web applications using React, Node.js, and AWS. Passionate about clean code, performance optimization, and delivering user-centric products in Agile environments. Open to Senior Engineer and Tech Lead opportunities.",
    },
    recruiterTips: [
      "Add 'Open to Work' frame for 40% more recruiter messages",
      "Post or repost 1 technical article per week for visibility",
      "Use all 50 LinkedIn skill slots — each skill is searchable",
      "Add location to appear in local recruiter searches",
      "Connect with 500+ people to unlock full search visibility",
    ],
    resumeVsLinkedIn: [
      { field: "Job Title", resumeValue: "Software Engineer", linkedinNote: "Check it matches exactly", aligned: true },
      { field: "Employment Dates", resumeValue: "Present", linkedinNote: "Ensure no date gaps", aligned: true },
      { field: "Skills", resumeValue: "React, Node.js, Python", linkedinNote: "Must appear in LinkedIn Skills section", aligned: false },
    ],
    overallRecommendation: "Your LinkedIn score is 62/100. The biggest gaps are a weak About section and missing skills. Add 15+ skills, rewrite your headline with keywords, and pin a featured project to immediately boost recruiter visibility.",
  };
}

function mockGitHubAnalysis(username = "user", githubData = {}) {
  const repos = githubData.repos || [];
  const langs = [...new Set(repos.map(r => r?.language).filter(Boolean))];

  return {
    githubScore: repos.length > 0 ? Math.min(85, 40 + repos.length * 5) : 58,
    detectedTechStack: langs.length > 0 ? langs : ["JavaScript", "Python", "React", "Node.js"],
    detectedRole: "Full Stack Developer",
    topProjects: repos.length > 0
      ? repos.slice(0, 3).map(r => ({
          name: r.name,
          relevance: r.stargazers_count > 5 ? "high" : "medium",
          strength: `Built with ${r.language || "unknown"}`,
          improvement: "Add detailed README with tech stack, screenshots, and live demo link",
        }))
      : [
          { name: "portfolio-site", relevance: "high", strength: "Shows frontend skills", improvement: "Add README with screenshots and live demo" },
          { name: "api-server", relevance: "high", strength: "Demonstrates backend work", improvement: "Add unit tests and deployment instructions" },
          { name: "data-scripts", relevance: "medium", strength: "Shows Python knowledge", improvement: "Add docstrings and example outputs" },
        ],
    missingFromResume: ["TypeScript", "Jest", "Docker", "GitHub Actions"],
    profileWeaknesses: [
      { issue: "No pinned repositories", fix: "Pin your 6 best projects on your profile", priority: "high" },
      { issue: "Missing or empty READMEs", fix: "Add README with description, tech stack, setup, screenshots", priority: "high" },
      { issue: "Irregular commit history", fix: "Commit daily — green squares signal active development", priority: "medium" },
      { issue: "No profile README", fix: "Create a profile README repo with your bio and links", priority: "medium" },
    ],
    readmeScore: 35,
    portfolioTips: [
      "Pin exactly 6 repos — make them your best, most diverse work",
      "Every repo needs a README: what it does, tech stack, how to run it, live demo",
      "Add a profile README (github.com/username/username) with your bio and links",
      "Contribute to 1-2 open source projects — it shows collaboration skills",
      "Add topics/tags to every repo so they appear in GitHub search",
    ],
    keywordsToHighlight: langs.length > 0 ? langs : ["JavaScript", "Python", "React", "REST API", "Node.js"],
    resumeGithubSync: [
      { skill: "React", inResume: true, inGithub: true, action: "Already aligned ✅" },
      { skill: "TypeScript", inResume: false, inGithub: true, action: "Add to resume Skills section" },
      { skill: "Docker", inResume: false, inGithub: false, action: "Add a Dockerized project to GitHub" },
      { skill: "Testing/Jest", inResume: false, inGithub: true, action: "Add testing experience to resume" },
    ],
    bioSuggestion: `Full Stack Engineer | ${langs.slice(0, 3).join(" · ") || "React · Node.js · Python"} | Building products users love | Open to opportunities`,
    overallRecommendation: `GitHub score is ${repos.length > 0 ? Math.min(85, 40 + repos.length * 5) : 58}/100. Critical actions: pin your 6 best repos, write proper READMEs with screenshots, and create a profile README. Skills visible in GitHub but missing from your resume should be added immediately.`,
  };
}
