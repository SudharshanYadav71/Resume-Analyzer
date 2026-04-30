Here's the full master prompt you can paste directly into Figma AI (or any AI design tool) — it covers all 10 improvements in one shot:

---

**Full Figma Prompt — Resume Analyzer UI Improvement Set**

> Design a complete dark-themed AI SaaS application called **"Resume Analyzer"** using indigo (#6366f1) as the primary brand color and #0b1220 as the background. Deliver the following 10 screens and components as individual Figma frames, organized in a structured layout:
>
> **1. Session Guard Modal (Route Protection)**
> A full-screen overlay with a semi-transparent dark backdrop. Centered card with a lock icon at top, headline "Your session has expired", subtitle "Please sign in to continue", a filled indigo primary button labeled "Sign in", and a ghost text link "Go to home" below it. Rounded corners, clean sans-serif typography.
>
> **2. Sidebar Navigation with Coming Soon States**
> A 256px fixed left sidebar on #0f172a. Logo icon (rounded square with sparkles) + "Resume Analyzer" wordmark in font-medium 15px at the top. Navigation grouped into two sections: Active routes — Overview, Upload Resume, Resume Generator, History (each with icon and label). Feature items — ATS Score, Resume Rewriter, JD Match, Salary Insights, Cover Letter, LinkedIn Optimizer, Competitor Analysis, Progress Tracker — each showing a small gray "Coming soon" pill badge on the right. Active item has an indigo filled background. Settings and Logout pinned to the bottom with a top divider.
>
> **3. Login Form with Inline Validation Errors**
> A centered glassmorphism card on a dark animated background. Floating label email input with red border, red error icon, and message "Please enter a valid email address" below. Password input with "Password is required" error. A disabled indigo primary button that activates only when inputs are valid. "Forgot password?" subtle link. Google and GitHub social login buttons with brand icons. Below the card, a "Don't have an account? Sign up" link.
>
> **4. Theme Toggle Component — 3 Variants**
> Show three compact toggle designs side by side in a topbar context: (a) Icon-only button — sun/moon icon with tooltip; (b) Pill toggle with "Light" and "Dark" labels and a sliding indicator; (c) Dropdown with three options: Light, Dark, System — each with its icon. Indigo active state. Show both light and dark versions of each.
>
> **5. Button Component Spec Sheet**
> A design system documentation layout showing the Button in 3 variants (Primary, Secondary, Ghost) × 4 states (Default, Hover, Active/Pressed with ripple, Loading with spinner). Label each cell. Indigo for primary. Below, a code annotation callout showing the correct ripple implementation using functional state updater pattern. Dark and light mode rows.
>
> **6. Contextual TopBar — 3 Variants**
> Three topbar frames stacked vertically at full width, height 64px, dark background: (a) Upload page — title "Upload Resume", no action buttons, only notification bell + user avatar; (b) Dashboard — title "Overview" with Copy, Download, Re-analyze action buttons + bell + avatar; (c) Profile page — title "My Profile" with only an "Edit Profile" button + bell + avatar. Consistent spacing and typography across all three.
>
> **7. Three UI State Screens**
> (a) Loading skeleton — Dashboard layout with animated shimmer placeholders replacing the ATS circular gauge, skill bar chart, and quick fixes card. Gray shimmer blocks at correct sizes. (b) Upload progress — A card showing filename, file size, a 65% progress bar in indigo with label "Analyzing your resume...", a cancel link below. (c) Empty history — Centered empty state illustration (document + magnifying glass icon), headline "No analyses yet", subtext "Upload your resume to get started", indigo primary CTA button.
>
> **8. Accessibility Annotation Overlay**
> The Sidebar component with blue sticky-note callout annotations pointing to each interactive element with lines: Logo area → "role=button, aria-label=Go to dashboard"; each nav item → "aria-current=page on active item"; Bell icon → "aria-label=Notifications, 3 unread"; User menu button → "aria-haspopup=true, aria-expanded=false". Annotations styled like a Figma accessibility handoff spec sheet. Light background for legibility.
>
> **9. Animation Comparison — Login Logo Icon**
> Two side-by-side frames: (a) Overcrowded — a rounded square sparkles icon with a blurry pulsing glow behind it, a rotating dashed border ring, 3D flip indicator, floating bounce arrows — all labeled individually with red "avoid" annotations; (b) Recommended — the same icon with a single subtle breathing scale pulse on mount then static, labeled with a green checkmark. Educational before/after layout on dark background.
>
> **10. Brand Wordmark Typography Comparison**
> Five rows showing the "Resume Analyzer" wordmark next to the indigo logo icon in different text styles: (1) Default weight inherited — labeled "Current — too thin" in red; (2) font-medium 15px; (3) font-semibold 15px; (4) font-medium 15px with letter-spacing -0.01em; (5) font-semibold 14px all caps with wider tracking. Highlight the recommended option (row 4) with a green "Recommended" badge. Dark sidebar background. Design system comparison layout.
>
> **Global design rules across all frames:** Use #0b1220 as page background, #1f2937 for cards, #6366f1 as primary/indigo, #f3f4f6 for text, rgba(255,255,255,0.1) for borders. Font: Inter or system sans-serif. Border radius: 12px for cards, 8px for inputs and buttons. No gradients except on the logo icon. Keep all UI flat, clean, and minimal.

---

You can paste this whole block into **Figma AI**, **Galileo**, **Uizard**, or **Anima** and it will generate all 10 screens in one pass. If you want individual prompts broken out per screen, just ask and I'll split them up.