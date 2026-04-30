# Resume Analyzer Design System

## Design Constraints Applied

### Spacing System
- **Base unit**: 8px
- **Component padding**: 16px (2× base)
- **Page padding**: 24px (3× base)
- **Sidebar gaps**: 16px between items
- **Card spacing**: 24px between cards

### Layout
- **Max content width**: 1280px (centered)
- **Sidebar width**: 256px (fixed)
- **Border radius**: 8px (consistent throughout)

### Typography Scale
```css
H1: 24px / font-weight: 600 (semibold) / line-height: 1.4
H2: 20px / font-weight: 600 (semibold) / line-height: 1.4
Body: 14px / font-weight: 400 (regular) / line-height: 1.6
Small: 12px / font-weight: 500 (medium)
Button: 14px / font-weight: 500 (medium) / line-height: 1.5
```

### Icons
- **Style**: Heroicons-style outline icons
- **Size**: 20px (w-5 h-5)
- **Stroke width**: 1.5px
- **Consistent across all components**

### Colors
```css
Primary: #6366f1 (Indigo)
Background (Dark): #0b1220
Card (Dark): #1f2937
Sidebar (Dark): #0f172a
Border (Dark): rgba(255, 255, 255, 0.1)
```

### Interactive States

#### Buttons
- **Hover**: brightness +5%
- **Focus**: 2px indigo ring with 2px offset
- **Active**: Ripple animation + reduced opacity
- **Disabled**: 50% opacity + cursor not-allowed
- **Loading**: Spinner icon + disabled state

#### Inputs
- **Default**: Transparent background, border
- **Focus**: 2px indigo ring with 2px offset
- **Error**: Red border + red focus ring
- **Disabled**: 50% opacity

#### Links/Navigation
- **Hover**: Background accent + brightness +5%
- **Active**: Indigo background + white text
- **Focus**: 2px indigo ring

### Shadows
- **Cards**: `0 4px 20px rgba(0, 0, 0, 0.25)` (dark theme)
- **Cards**: `0 4px 20px rgba(0, 0, 0, 0.15)` (light theme - lighter)
- **Dropdowns/Modals**: Same as cards
- **Consistent throughout application**

### Component Consistency
All components maintain strict consistency:
- Same border radius (8px)
- Same spacing increments (8px system)
- Same shadow values
- Same transition timing (200ms for most, 300ms for complex)
- Same focus ring styling across all interactive elements

### Animations
- **Ripple**: Button press feedback (600ms ease-out)
- **Breathe**: Logo subtle scale pulse (3s ease-in-out infinite)
- **Shimmer**: Loading skeleton (1.5s ease-in-out infinite)
- **Gradient**: Background subtle animation (4s ease-in-out infinite)

## Component Library

### Core Components
1. **Button** - 3 variants (Primary, Secondary, Ghost) with all states
2. **ThemeToggle** - 3 variants (Icon-only, Pill, Dropdown)
3. **Sidebar** - Navigation with active states and coming soon badges
4. **TopBar** - Contextual action buttons per page
5. **Layout** - Max-width wrapper with proper spacing
6. **SessionGuard** - Modal overlay for session expiration

### Pages

#### Active Features
1. **Landing** - Full marketing page with hero, features, testimonials, pricing, FAQ
2. **Login** - Inline validation, social auth, glassmorphism card
3. **Dashboard (Overview)** - User stats, ATS score gauge, skill bars, quick fixes, score progress chart, recent activity
4. **Upload Resume** - Drag-drop, progress bar, recent uploads
5. **ATS Score** - Detailed category breakdown, scoring analysis, recommendations by impact level
6. **Resume Rewriter** - AI-powered suggestions with before/after comparison, impact labels, bulk apply
7. **Resume Generator** - 7-step multi-step form with live preview
8. **JD Match** - Split layout with job description input and keyword comparison
9. **Cover Letter** - Tone selector, length slider, inline AI editor
10. **Progress Tracker** - Metrics dashboard, score history chart, weekly roadmap, kanban board
11. **History** - Empty state or analysis list with scores
12. **Profile** - Edit mode with form validation
13. **Settings** - Theme controls, notifications
14. **Design System** - Component showcase and documentation

### Feature Highlights

#### ATS Score Page
- Overall score with visual gauge (0-100)
- 6 category breakdown: Contact Info, Keywords, Experience, Education, Formatting, Readability
- Color-coded status: Excellent (green), Good (blue), Needs Improvement (yellow), Critical (red)
- Detailed feedback per category with actionable items
- Priority recommendations by impact (High/Medium/Low)

#### Resume Rewriter Page
- AI-generated improvement suggestions
- Before/after comparison for each suggestion
- Impact level indicators (High/Medium/Low)
- Bulk selection and apply functionality
- Copy individual improvements
- Reasoning explanation for each suggestion

#### Enhanced Dashboard
- Welcome banner with personalized greeting using logged-in user's name
- 4 stat cards: Resumes Analyzed, Avg ATS Score, AI Improvements Applied, Days Active
- ATS score gauge with circular progress indicator
- Top skills bar chart
- Quick fixes with priority indicators
- Resume summary and recent activity timeline
- Score progress chart showing improvement over time
- Quick action buttons to key features

#### JD Match Page
**Split Layout:**
- Left Panel (48%): Job description textarea, role selector dropdown, seniority pills (Junior/Mid/Senior)
- Right Panel (52%): Match results with circular score gauge (84%), keyword metrics
- Color-coded skills: Matched (green), Missing (red with + icon), Partial (amber)
- Keyword comparison table with 8 rows showing Found/Missing/Weak status
- Action buttons: "Add to resume" for missing keywords, "Strengthen" for weak ones
- AI recommendation card with indigo left border
- Empty state with overlapping document illustration

#### Cover Letter Generator
**Left Panel (380px):**
- Target role inputs: Job title + Company name
- Tone selector: 4 cards (Professional, Confident, Friendly, Creative) with icons and examples
- Length slider: Brief (100 words) / Standard (250 words) / Detailed (400 words)
- Highlights checklist: 5 options (Achievement, Leadership, Technical, Cultural, Transition)
- Optional JD textarea for personalization

**Right Panel:**
- Generated letter in white card with 1.8 line-height
- Copy, Download, Regenerate buttons in topbar
- Inline AI suggestions popup on text selection with 3 rewrite options
- Customize further section with suggestion chips
- Empty state with sparkles icon

#### Progress Tracker
**Top Metrics (4 cards):**
- ATS Score: 78 with +12 this week indicator
- Skills Added: 6 since last analysis
- Applications: 8 total (3 pending, 1 interview)
- Profile Strength: 72% circular gauge

**Score History Chart:**
- Line chart with 6 weeks of data (52 → 78)
- Indigo line with gradient fill below
- Dots at each point, larger dot for current week
- Tooltips showing "Week 4 — added Docker, CI/CD"

**Improvement History:**
- Timeline list with 5 recent improvements
- Each entry: date badge, action description, +points indicator
- Indigo icon and green point badge

**Next Recommended Actions:**
- 4 prioritized tasks with checkboxes
- Impact badges: High (green), Medium (yellow), Low (blue)
- Tasks include skill additions, profile optimization

**6-Week Learning Roadmap:**
- Vertical timeline with indigo progress line
- 6 weeks: Foundation → Skills Gap → Hands-on Project → Interview Prep → Applications → Negotiation
- Status: Completed (green checkmark), In Progress (pulsing indigo with 60% progress bar), Upcoming (gray)
- Each week shows title, 3 tasks, status badge

**Application Status Board (Kanban):**
- 4 columns: Applied (3 cards), In Review (2 cards), Interview (1 card), Outcome (2 cards)
- Card details: Company logo circle with initial, role, date
- Special badges: "Recruiter viewed" (amber), Interview date (indigo pill)
- Offer card with green border and salary, Rejected card with red tint
- "Add application" button at bottom of Applied column

#### Landing Page
**Public Marketing Page** (no sidebar, standalone):
- Fixed translucent topbar with logo, nav links, and CTA buttons
- Hero section: AI badge pill, large headline with indigo highlight, social proof avatars, dashboard preview mockup with 3D perspective tilt
- Social proof bar: Company logos (Google, Stripe, Amazon, etc.) with fade mask
- Problem/Solution comparison: 2-column layout with red X vs green checkmarks
- Features grid: 3x2 cards with icons, titles, descriptions (ATS Score, Rewriter, JD Match, Salary, Cover Letter, Progress)
- How it works: 4-step horizontal flow with dotted connector line and icons
- Testimonials: 3-column grid with avatar circles, 5-star ratings, quotes
- Pricing: 3 tiers (Free/Pro/Team) with monthly/yearly toggle, Pro highlighted with border and scale
- FAQ: Accordion with expandable answers (first 2 expanded by default)
- Final CTA: Large centered section with dual buttons
- Footer: 4-column grid (Brand, Product, Resources, Company) with social icons and bottom copyright bar

**Design specs:**
- No gradients (flat surfaces only)
- Section alternates: #0b1220 and #0d1117 backgrounds
- Cards: 16px border radius (larger than app default)
- Typography: Syne for headings (800 weight, tight tracking -0.03em), DM Sans for body
- Section padding: 96px vertical
- Max width: 1200px centered (wider than app default)
- Hover states: border color change to primary/30 on feature cards
- All CTAs include icons (Sparkles, Arrow, Play)

## Implementation Notes

- All components use CSS custom properties from `theme.css`
- Dark mode is the default
- Focus states use ring-offset to ensure visibility on dark backgrounds
- All interactive elements have proper ARIA labels and roles
- Icons are consistent size (20px) across the entire application
- Spacing follows strict 8px increment system
- Max content width (1280px) applied via Layout component wrapper
