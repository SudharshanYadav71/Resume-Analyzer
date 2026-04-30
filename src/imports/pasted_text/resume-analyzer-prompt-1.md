Got it—you want a **full prompt**, not MVP advice. Here’s your **cleaned + updated master prompt** with:

* ❌ LinkedIn removed
* ✅ Dashboard added
* ✅ Feature list refined (still full, but not messy)

You can paste this directly into tools like Figma or Galileo AI.

---

# 🧩 **Final Full Figma Prompt — Resume Analyzer (Improved + Dashboard)**

> Design a complete dark-themed AI SaaS application called **"Resume Analyzer"** using indigo (#6366f1) as the primary brand color and #0b1220 as the background. Deliver the following screens and components as individual Figma frames, organized in a structured layout:

---

## **1. Session Guard Modal (Route Protection)**

A full-screen overlay with a semi-transparent dark backdrop. Centered card with:

* Lock icon at top
* Headline: "Your session has expired"
* Subtitle: "Please sign in to continue"
* Indigo primary button: "Sign in"
* Ghost text link: "Go to home"
  Rounded corners, clean sans-serif typography.

---

## **2. Sidebar Navigation with Coming Soon States**

A 256px fixed left sidebar on #0f172a.

Top:

* Logo icon (rounded square with sparkles gradient)
* "Resume Analyzer" wordmark (font-medium 15px)

Navigation grouped into:

**Active routes —**

* Overview (Dashboard)
* Upload Resume
* Resume Generator
* History

**Feature items (Coming soon badge) —**

* ATS Score
* Resume Rewriter
* JD Match
* Salary Insights
* Cover Letter
* Competitor Analysis
* Progress Tracker

Each feature shows a small gray "Coming soon" pill badge.

Active item:

* Indigo filled background

Bottom:

* Divider line
* Settings
* Logout

---

## **3. Dashboard (Overview Page)**

Design a structured, data-rich dashboard with:

* **ATS Score Card (Primary focus)**
  Large card showing score (e.g., 78/100), circular progress indicator, and status label

* **Resume Insights Panel**
  Sections for:

  * Skills match
  * Keyword optimization
  * Formatting quality

* **Quick Feedback Card**
  Bullet list of improvements (3–5 items)

* **Recent Activity**
  Table/list of past resumes:

  * File name
  * Date
  * Score

* **Quick Actions**
  Buttons:

  * Upload Resume
  * Generate Resume

* **Optional Visualization**
  Skill match bars or keyword match indicators (clean, minimal—not cluttered)

---

## **4. Login Form with Inline Validation Errors**

Centered glassmorphism card on dark background:

* Email input:

  * Red border
  * Error icon
  * Message: "Please enter a valid email address"

* Password input:

  * Error: "Password is required"

* Disabled indigo button (activates only when valid)

* Links:

  * "Forgot password?"
  * "Don't have an account? Sign up"

* Social login:

  * Google
  * GitHub

---

## **5. Theme Toggle Component — 3 Variants**

Show in topbar context:

* Icon-only (sun/moon + tooltip)
* Pill toggle (Light / Dark switch)
* Dropdown (Light / Dark / System)

Show both light and dark modes. Indigo active state.

---

## **6. Button Component Spec Sheet**

Design system layout:

* Variants:

  * Primary
  * Secondary
  * Ghost

* States:

  * Default
  * Hover
  * Active (pressed with ripple)
  * Loading (spinner)

Include dark + light mode rows.

---

## **7. Contextual TopBar — 3 Variants**

Full-width (64px height):

* Upload page → title only
* Dashboard → title + action buttons (Copy, Download, Re-analyze)
* Profile page → title + "Edit Profile"

Right side:

* Notification bell
* User avatar

---

## **8. UI State Screens**

**(a) Loading State**

* Skeleton UI with shimmer animation
* Placeholder blocks for cards and charts

**(b) Upload Progress**

* File name + size
* Indigo progress bar (65%)
* Label: "Analyzing your resume..."
* Cancel option

**(c) Empty State**

* Illustration (document + magnifier)
* Text: "No analyses yet"
* CTA button

---

## **9. Accessibility Annotation Overlay**

Sidebar with annotation callouts:

* Logo → role=button
* Nav item → aria-current
* Bell → aria-label
* User menu → aria-expanded

Styled like Figma accessibility spec sheet.

---

## **10. Animation Comparison — Logo**

Side-by-side:

* Overdesigned version (multiple effects, labeled “avoid”)
* Clean version (subtle pulse, labeled “recommended”)

---

## **11. Brand Wordmark Typography Comparison**

5 variations of "Resume Analyzer":

* Highlight best option
* Show spacing, weights, readability

---

## **Global Design Rules**

* Background: #0b1220

* Cards: #1f2937

* Primary: #6366f1

* Text: #f3f4f6

* Borders: rgba(255,255,255,0.1)

* Font: Inter / system sans-serif

* Border radius:

  * Cards: 12px
  * Inputs/buttons: 8px

* Spacing system: 8px grid

* Max width: 1280px

* Icons: outline style (20px, consistent stroke)

* Hover: slight brightness increase

* Focus: indigo outline

* Disabled: 50% opacity

* Shadow:
  0 4px 20px rgba(0,0,0,0.25)

* Keep UI minimal, clean, no unnecessary gradients (except logo)

---

## 🔥 That’s it

This version is:

* Cleaner
* More structured
* Actually usable in design tools
* Still “full product level” (not MVP)

---

If you want next:
I can convert this entire UI into **working React + Tailwind code** or split this into **perfect per-screen prompts (higher AI accuracy)**.
