# Design Guidelines: Professional Resume Website for Xander Castillo

## Design Approach
**Hybrid Approach**: Combining clean developer portfolio aesthetics (inspired by modern GitHub profiles, Notion resumes) with Material Design principles for a polished, professional tech resume.

## Core Design Principles
- **Professional Clarity**: Prioritize information hierarchy and readability
- **Technical Credibility**: Design should reflect CS/cybersecurity competence
- **Scannable Layout**: Recruiters should quickly find key information
- **Modern Polish**: Clean, contemporary aesthetic without unnecessary decoration

## Typography System
- **Headings**: Inter or Space Grotesk - bold, technical feel
  - H1 (Name): text-5xl md:text-6xl font-bold
  - H2 (Section titles): text-3xl md:text-4xl font-bold
  - H3 (Role titles): text-xl md:text-2xl font-semibold
- **Body Text**: System UI stack or Inter - 16px base, leading-relaxed
- **Accent Text**: Monospace font (JetBrains Mono) for technical details, email, contact info

## Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-20
- Container max-width: max-w-5xl
- Card padding: p-6 md:p-8
- Element spacing: gap-4, gap-6, gap-8

## Component Library

### Hero Section
- Full-width container with subtle gradient or solid background
- Centered layout with name as prominent heading
- Contact information displayed horizontally with icons (email, phone, location)
- Professional title/tagline: "Computer Science Student | Cybersecurity Track"
- Optional: Professional headshot (circle crop, 150-200px diameter)
- CTA buttons: "Download Resume" + "Contact Me" with glass-morphism background

### Education Section
- Single prominent card layout
- University name and degree as heading
- GPA and Dean's List highlighted with subtle badge/chip styling
- Two-column grid for coursework (Current | Future)
- Graduation date prominently displayed

### Technical Skills Section
- Three-column grid on desktop, single column on mobile
- Categorized cards: Languages | Software | Operating Systems
- Skills displayed as clean pills/chips with subtle hover states
- Icon integration for each category (code icon, tools icon, OS icon)

### Experience Sections (Volunteer & Leadership)
- Vertical timeline layout with connecting line on left
- Each role as a card with:
  - Role title and organization as heading
  - Date range in monospace font, right-aligned
  - Bullet points with checkmark/chevron icons
  - Subtle hover elevation effect

### Footer
- Minimal footer with copyright and "Built with React" note
- Social links if applicable (GitHub, LinkedIn)

## Images
**Hero Section**: Optional professional headshot (circle cropped, positioned center or left of name)
**No large hero background image** - keep focus on content

## Interactions & Animations
- Smooth scroll navigation (if nav menu implemented)
- Subtle hover states on cards (slight elevation shadow)
- Pill/chip hover effects in skills section
- NO complex animations - keep professional and fast

## Navigation (Optional but Recommended)
- Sticky header with smooth-scroll links to sections
- Simple horizontal nav: About | Education | Skills | Experience | Contact
- Mobile: Hamburger menu collapsing to vertical list

## Accessibility
- Semantic HTML throughout (header, main, section, article tags)
- ARIA labels for icon-only buttons
- Keyboard navigation support
- Sufficient color contrast for all text elements