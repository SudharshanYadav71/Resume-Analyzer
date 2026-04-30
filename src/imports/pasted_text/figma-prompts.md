Here are all 20 Figma prompts, one per improvement:

---

## 🟢 Free Wins (Already Installed Packages)

**1. Dark / Light Theme Toggle**
> Design a theme toggle component for a dark SaaS topbar. Show 3 variants stacked: (a) icon-only sun/moon button with tooltip "Switch to light mode", (b) sliding pill toggle labeled "Light" and "Dark" with smooth indicator animation, (c) a dropdown with Light, Dark, System options each with icon. All in a 64px topbar context, right-aligned next to the notification bell. Indigo active state. Dark #0b1220 background. Flat, no gradients.

---

**2. Form Validation — Login & Register**
> Design a login screen for a dark AI SaaS. Show two field states side by side: (a) Error state — email input with red 1.5px border, small red X icon inside right edge, error message "Please enter a valid email" in red 12px below the field. Password field showing "Password must be at least 8 characters". Submit button disabled and grayed out. (b) Valid state — both fields with green checkmark icon inside, submit button fully active in indigo. Both states inside a glassmorphism card on a dark #0b1220 background.

---

**3. Toast Notification System**
> Design a toast notification system for a dark SaaS app. Show 4 toast variants stacked in bottom-right corner, each 320px wide with 8px gap between them: (a) Success — green left border, checkmark icon, "Resume analyzed — ATS score: 78", dismiss X right, (b) Error — red left border, alert icon, "Upload failed — file too large", (c) Info — indigo left border, info icon, "Analysis in progress…" with subtle loading bar at bottom, (d) Warning — amber left border, triangle icon, "Your session expires in 5 minutes". All on dark #1f2937 card, rounded 10px, subtle drop shadow.

---

**4. Confetti Score Milestone**
> Design a score milestone celebration screen for a dark resume SaaS. Full dashboard view where the ATS score gauge just hit 80. Show: large circular gauge center-screen showing "80" with an indigo arc, surrounded by colorful confetti particles (indigo, purple, white, amber shapes) bursting outward. Below the gauge: a congratulations banner card "You crossed 80! Top 25% of candidates" in indigo with sparkles icon. A "Share your score" button and "Keep improving" ghost button. Confetti particles fade toward edges. Dark #0b1220 background.

---

**5. Drag to Reorder — Resume Generator**
> Design a drag-and-drop experience for a resume experience section in a dark multi-step form. Show 3 experience entry cards stacked. The middle card is being dragged — show it lifted with a very subtle shadow and slight rotation (2deg), semi-transparent (85% opacity), with a dashed border placeholder where it will drop shown below it. Each card has a drag handle (6-dot grid icon) on the left edge that changes to a grab cursor. Cards show: company name, role, date range, and a truncated bullet. Indigo accent. Card background #1f2937.

---

## 🔵 New Features

**6. Auth Guard — Session Expired Modal**
> Design a session expired modal for a dark SaaS. Full screen with a blurred dark overlay (backdrop-filter blur). Centered card 480px wide: lock icon in an indigo circle at top, headline "Session expired" in 24px Syne bold, subtitle "Sign in again to continue where you left off" in muted gray, indigo primary "Sign in" button full width, ghost "Go to home" link below. Outside the card show the blurred dashboard in the background so user sees what they're locked out of. Rounded 16px corners.

---

**7. Real AI Analysis — Upload & Processing Screen**
> Design a resume upload and AI analysis flow screen for a dark SaaS. Show 3 states as a horizontal progression: State 1 — Upload zone: large dashed border rectangle, cloud upload icon center, "Drop your resume here" headline, "PDF or DOCX up to 5MB" subtitle, browse button. State 2 — Processing: file card showing filename + size, animated indigo progress bar at 60%, "Extracting text…" label, 4 step checklist below (Parsing PDF ✓, Extracting sections ✓, AI keyword analysis… spinning, Calculating score — pending). State 3 — Complete: green checkmark burst, "Analysis complete" headline, "Score: 78/100" large, "View results" indigo button. Dark #0b1220 background.

---

**8. Missing Feature Pages — Sidebar with Routes**
> Design a left sidebar for a dark AI resume SaaS showing all navigation items with proper routing states. Dark #0f172a background, 256px wide. Section 1 "Main" — Overview (active, indigo filled), Upload Resume, Resume Generator, History. Divider. Section 2 "AI Tools" — ATS Score, Resume Rewriter, JD Match, Salary Insights, Cover Letter, LinkedIn Optimizer, Competitor Analysis, Progress Tracker. Each AI Tools item has a small indigo "Soon" pill badge on the right. Section 3 bottom — Settings, Logout with divider above. Show collapsed 64px version alongside showing icon-only with tooltip. Active item has indigo background and left border accent.

---

**9. Zustand Persist — Resume Autosave Indicator**
> Design an autosave status indicator component for a dark resume generator. Show 3 states of a small status badge in the top right of the form: (a) Saving — rotating sync icon + "Saving…" in muted gray, (b) Saved — green dot + "All changes saved" fading in, (c) Offline/Error — amber triangle + "Changes not saved — reconnect". Below the badge show a slim progress bar across the top of the form indicating step 3 of 7. Also show a "Resume from where you left off" banner that appears on page load when saved data is detected — indigo left border card with "Welcome back! Your resume data was restored." and a "Clear and start over" ghost link.

---

**10. Analysis History Store — History Page**
> Design a Resume Analysis History page for a dark SaaS. Full page with sidebar. Content area header: "Analysis history" title, "4 analyses" subtitle, sort dropdown right-aligned. Below: a list of 4 history cards, each full width. Each card shows: left — PDF file icon in colored circle, filename, date analyzed, "4 days ago" relative time. Center — ATS score badge large "78" in green circle, 3 tag pills: "12 keywords matched", "3 missing", "5 quick fixes". Right — "View report" indigo button, "Download PDF" ghost button, 3-dot menu. Cards sorted newest first. Empty state shown below the list (smaller): illustration of empty folder, "No analyses yet", "Upload your resume to get started" CTA.

---

**11. Notification Center — Bell Dropdown**
> Design a notification center popover for a dark SaaS topbar. Bell icon button with a red "3" count badge. When clicked shows a 360px wide dropdown panel below: header "Notifications" left, "Mark all read" link right, close X. List of 4 notifications: (a) green dot — "Your ATS score improved to 78 (+6 pts)" — 2 min ago, (b) indigo dot — "Resume analysis complete — 3 quick fixes found" — 1 hr ago, (c) amber dot — "Cover letter ready to download" — 3 hrs ago, (d) gray dot (read) — "Welcome to Resume Analyzer!" — 2 days ago. Each row: colored dot left, message text, timestamp right, subtle hover state. Footer "View all notifications" centered link.

---

**12. Keyboard Shortcuts Modal**
> Design a keyboard shortcuts reference modal for a dark SaaS app. Opens with ? key. Dialog 540px wide, dark #1f2937 card. Header: keyboard icon + "Keyboard shortcuts", close X right. Body: 3 columns of shortcut groups. Group 1 "Navigation" — Cmd+U Upload, Cmd+G Generator, Cmd+H History, Cmd+D Dashboard. Group 2 "Actions" — Cmd+Enter Analyze, Cmd+S Save, Cmd+D Download, Cmd+C Copy score. Group 3 "View" — ? Open shortcuts, Esc Close modal, Tab Focus next, / Search. Each row: action label left, kbd element right showing the key combo in monospace with a subtle border and rounded corners. Footer: "Shortcuts work globally" in muted text.

---

## 🟠 Code Quality

**13. Remove MUI — Bundle Size Comparison**
> Design a before/after performance comparison card for a developer dashboard. Dark card #1f2937, 600px wide. Title "Bundle size audit" with a performance speedometer icon. Two columns side by side: Before — a stacked bar chart showing bundle composition: App code 180KB (indigo), Radix/shadcn 95KB (blue), MUI Material 210KB (red), MUI Icons 90KB (red), Emotion 42KB (red). Total "617KB" in large red. After — same chart with MUI rows gone: App code 180KB (indigo), Radix/shadcn 95KB (blue). Total "275KB" in large green. Below: "-55% bundle size" stat in green, "Faster initial load" and "Smaller mobile download" as checkmark bullets.

---

**14. Error Boundary — Crash Recovery Screen**
> Design an app crash recovery screen for a dark SaaS. Full page, centered content. Large abstract broken-circuit illustration at top (geometric, indigo + gray tones). Headline "Something went wrong" in 28px Syne bold. Subtitle "An unexpected error occurred. Your data is safe." in muted gray. Two buttons: "Reload page" indigo primary, "Go to home" ghost. Below buttons: collapsible "Error details" disclosure showing a code block with a fake stack trace in monospace red text. Bottom: "If this keeps happening contact support ↗" in muted small text. Dark #0b1220 background, feels calm not alarming.

---

**15. API Service Layer — Architecture Diagram**
> Design a clean architecture diagram card for a developer documentation page. Dark card background. Title "Service layer structure". Shows a 3-tier vertical diagram: Top tier (blue boxes) — Dashboard.tsx, Upload.tsx, History.tsx labeled "Components". Arrow down labeled "call". Middle tier (indigo boxes) — analysisService.ts, authService.ts, resumeService.ts labeled "Services". Arrow down labeled "fetch". Bottom tier (purple boxes) — /api/analyze, /api/auth, /api/resume labeled "API endpoints". Each tier connected by vertical arrows with method names (analyzeResume(), login(), downloadPDF()). Clean flat boxes, monospace labels, minimal grid lines. No gradients.

---

**16. Button Ripple Bug — Before/After Fix**
> Design a developer debug comparison card for a dark UI. Two side-by-side states of a button ripple effect labeled clearly. Left panel "Stale closure bug" — show an indigo button being rapidly clicked, with ripple circles overlapping incorrectly (some missing, inconsistent sizes), a red annotation arrow pointing to the button with code label "setRipples([...ripples, new])" in red monospace. Right panel "Fixed with functional updater" — same button with clean, correctly stacked ripple circles all visible, green annotation pointing with "setRipples(prev => [...prev, new])" in green monospace. Both panels on dark #1f2937 card. Educational comparison layout.

---

**17. Lazy Loading — Route Code Splitting**
> Design a page load performance visualization for a developer dashboard. Dark card, title "Route-based code splitting". Left: "Before" — single large bar showing all JS loaded at once, total 617KB, label "Everything loads on first visit". Right: "After" — a waterfall chart showing initial bundle (180KB, loads immediately), then separate smaller bars appearing on route navigation: /dashboard +95KB, /resume-generator +78KB, /history +42KB, /profile +31KB. Each bar has a small route label. Below: stat cards "Initial load -68%" in green, "Time to interactive -1.2s" in green. Flat bar chart style, indigo fills, clean grid.

---

## 🔴 Performance

**18. Login Animation Fix — Before/After**
> Design an animation performance comparison card. Two phone-sized frames side by side on a dark background. Left frame "4 animations running" — shows a rounded square logo icon with visible annotation layers: outer rotating dashed ring (amber arrow "rotating"), blurred pulsing glow behind it (red arrow "blur glow — GPU intensive"), 3D flip indicator (red arrow "rotateY flip"), floating bounce arrows (red arrow "y-axis bounce"). CPU meter gauge below showing 78% usage. Label "Avoid" in red. Right frame "Single subtle pulse" — same icon, clean, just one gentle scale breathing animation. CPU meter at 4%. Label "Recommended" in green. Dark #0b1220 background.

---

**19. Font Preload — FOUT Prevention**
> Design a web performance optimization card for a developer reference sheet. Dark card #1f2937, title "Font loading strategy". Two side-by-side browser mockups, each showing a page loading sequence as 3 frames. Left mockup "Without preload" — Frame 1: page loads with invisible/fallback text (FOUT flash), Frame 2: layout shifts as real font loads, Frame 3: correct font but 400ms late. Red label "Flash of unstyled text". Right mockup "With preload + font-display: swap" — Frame 1: fallback font immediately readable, Frame 2: smooth swap to Inter, Frame 3: correct layout. Green label "No layout shift". Below each: timeline bars showing load order. Simple flat illustration style.

---

**20. PWA — Install Prompt & Offline Banner**
> Design a Progressive Web App install experience for a dark SaaS. Show 2 components: Component 1 — Install banner at bottom of screen (full width, dark #1f2937, slides up): app icon left, "Install Resume Analyzer for quick access" text, "Install" indigo button right, dismiss X. Component 2 — Offline warning banner at top (amber left border card): wifi-off icon, "You're offline — some features may be unavailable. Your saved data is still accessible." Dismiss link right. Below both banners show a third component: PWA splash screen (phone frame) — dark background, indigo logo icon centered, "Resume Analyzer" in Syne bold below, thin loading bar at bottom. All three on a dark canvas side by side.

---

Each prompt works directly in **Figma AI, Galileo, Uizard, or v0**. Paste any one and it generates the full screen or component. Want me to go deeper on any specific one?