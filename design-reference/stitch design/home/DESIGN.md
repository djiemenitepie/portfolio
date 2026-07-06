---
name: Luminous Developer
colors:
  surface: '#121317'
  surface-dim: '#121317'
  surface-bright: '#38393e'
  surface-container-lowest: '#0d0e12'
  surface-container-low: '#1a1b20'
  surface-container: '#1f1f24'
  surface-container-high: '#292a2e'
  surface-container-highest: '#343439'
  on-surface: '#e3e2e8'
  on-surface-variant: '#bacac7'
  inverse-surface: '#e3e2e8'
  inverse-on-surface: '#2f3035'
  outline: '#859491'
  outline-variant: '#3c4948'
  surface-tint: '#3cdcd1'
  primary: '#ffffff'
  on-primary: '#003734'
  primary-container: '#62f9ee'
  on-primary-container: '#00716b'
  inverse-primary: '#006a64'
  secondary: '#7bd6d1'
  on-secondary: '#003735'
  secondary-container: '#007774'
  on-secondary-container: '#a1fcf7'
  tertiary: '#ffffff'
  on-tertiary: '#2e3132'
  tertiary-container: '#e2e2e3'
  on-tertiary-container: '#636566'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#62f9ee'
  primary-fixed-dim: '#3cdcd1'
  on-primary-fixed: '#00201e'
  on-primary-fixed-variant: '#00504b'
  secondary-fixed: '#98f2ed'
  secondary-fixed-dim: '#7bd6d1'
  on-secondary-fixed: '#00201f'
  on-secondary-fixed-variant: '#00504d'
  tertiary-fixed: '#e2e2e3'
  tertiary-fixed-dim: '#c5c6c7'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454748'
  background: '#121317'
  on-background: '#e3e2e8'
  surface-variant: '#343439'
typography:
  display:
    fontFamily: Geist
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  code-label:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1200px
  gutter: 24px
  section-gap: 120px
  margin-mobile: 20px
---

## Brand & Style

The design system is engineered to project a sense of "premium technical mastery." It targets a high-end developer audience and discerning recruiters, evoking feelings of precision, depth, and clarity. 

The aesthetic is **Premium Dark**, blending high-fidelity minimalism with subtle technical motifs. It moves away from the "neon-cyberpunk" trope toward a more sophisticated, architectural approach to dark interfaces. The UI utilizes generous negative space to emphasize content, while faint grid lines and monochromatic depth layers provide a structural foundation reminiscent of IDEs and terminal environments.

The visual narrative focuses on "software craftsmanship"—clean code, logical structure, and luminous focus points. Every interaction should feel intentional and snappy, avoiding gimmicky animations in favor of high-performance transitions.

## Colors

The palette is anchored in high-contrast depths. The background uses a "Deep Charcoal" (#0B0C10) rather than pure black to allow for soft shadow depth and tonal layering. 

- **Primary (Electric Cyan):** Used sparingly for call-to-actions, active states, and critical highlights. It represents the "energy" of the code.
- **Secondary (Muted Teal):** Used for hover states and secondary elements to provide a transition between the primary accent and the dark base.
- **Neutral (Silver Grey):** Used for body text and labels to ensure maximum legibility without the harshness of pure white.
- **Surface Tones:** A secondary background tone (#1F2833) is used for cards and containers to create a distinct hierarchy against the primary background.

## Typography

This design system utilizes **Geist** for its core identity—a font designed specifically for developers and high-end interfaces. Its geometric precision and tight tracking provide a clean, modern look. 

To reinforce the technical nature of the portfolio, **JetBrains Mono** is used for "meta-information," such as tags, dates, terminal prompts, and actual code snippets. 

**Application Rules:**
- Use the **Display** style for hero sections with very tight letter spacing.
- **Code-label** should be used for technical metadata (e.g., "Language: TypeScript") and navigation items.
- Ensure all body text maintains a 0.7 to 0.8 opacity to prevent visual vibration against the deep dark background.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid Grid**. On desktop, content is constrained to a 1200px central container to maintain readability, while background elements (like grid lines) extend to the viewport edges.

- **Grid:** Use a 12-column grid for desktop with 24px gutters.
- **Rhythm:** Spacing follows a 4px base unit. Section vertical spacing is intentionally large (120px+) to create an editorial, premium feel.
- **Mobile:** Transition to a 4-column grid with 20px side margins. 
- **Technical Detail:** Use "faint grid lines" (1px width, 5% opacity primary color) to define main structural boundaries, echoing a blueprint or CAD software feel.

## Elevation & Depth

In this dark-themed design system, depth is communicated through **Tonal Layering** and **Subtle Glows** rather than traditional heavy shadows.

- **Surface Levels:** 
  - Level 0 (Base): #0B0C10
  - Level 1 (Cards/Floating): #1F2833
  - Level 2 (Popovers/Tooltips): #2D3A4A
- **Glow Effects:** Hovering over interactive elements should trigger a "Cyan Bloom"—a soft, 20px blur with low opacity (15%) using the Primary color.
- **Borders:** Instead of shadows, use 1px solid borders for Level 1 elements. Border color should be a slightly lighter version of the background (#2D3A4A).

## Shapes

The shape language is primarily **Soft (0.25rem)**. This provides a subtle nod to hardware engineering—precision-milled edges rather than organic curves.

- **Standard Elements:** 4px radius (buttons, input fields, cards).
- **Secondary Elements:** 8px radius for larger sections or images.
- **Geometric Accents:** Use 45-degree angled corners (clipped corners) sparingly for decorative elements or "status" chips to reinforce the "software terminal" aesthetic.

## Components

### Buttons
- **Primary:** Solid Electric Cyan background with #0B0C10 text. No border. On hover, apply a soft cyan glow.
- **Secondary:** Ghost style. 1px Primary color border with Primary color text. Transparent background.
- **Tertiary:** Monospaced text with a trailing arrow `->`.

### Cards
- Background: #1F2833. 
- Border: 1px solid #2D3A4A.
- Padding: 32px (generous).
- Interactive: On hover, the border color changes to the Primary color and the card lifts slightly via a subtle cyan bloom.

### Input Fields
- Dark background (#0B0C10) with a 1px border (#2D3A4A).
- Active state: Border becomes Primary color, and a faint monospaced label appears above the field.

### Chips / Tags
- Background: #1F2833.
- Text: JetBrains Mono, size 12px.
- Use a small dot of the primary color next to the text to signify "active" or "technical" status.

### Terminal Prompt
- A decorative component used as a header for code blocks. 
- Includes three circles (red, yellow, green) in the top-left, with the current file path in JetBrains Mono.