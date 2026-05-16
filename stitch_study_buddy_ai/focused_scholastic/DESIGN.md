---
name: Focused Scholastic
colors:
  surface: '#faf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#faf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f0'
  surface-container: '#efeeea'
  surface-container-high: '#e9e8e4'
  surface-container-highest: '#e3e2df'
  on-surface: '#1b1c1a'
  on-surface-variant: '#5a413d'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f2f1ed'
  outline: '#8e706c'
  outline-variant: '#e2bfb9'
  surface-tint: '#b22b1d'
  primary: '#570000'
  on-primary: '#ffffff'
  primary-container: '#800000'
  on-primary-container: '#ff8371'
  inverse-primary: '#ffb4a8'
  secondary: '#635d5a'
  on-secondary: '#ffffff'
  secondary-container: '#e6ded9'
  on-secondary-container: '#67625e'
  tertiary: '#3a210d'
  on-tertiary: '#ffffff'
  tertiary-container: '#533621'
  on-tertiary-container: '#c99f83'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410000'
  on-primary-fixed-variant: '#8f0f07'
  secondary-fixed: '#e9e1dc'
  secondary-fixed-dim: '#cdc5c0'
  on-secondary-fixed: '#1e1b18'
  on-secondary-fixed-variant: '#4b4642'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#eabda0'
  on-tertiary-fixed: '#2d1604'
  on-tertiary-fixed-variant: '#5f402a'
  background: '#faf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e3e2df'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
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
  label-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin: 32px
  container-max-width: 1280px
---

## Brand & Style

This design system embodies "Modern Scholasticism"—a synthesis of ultra-modern digital utility and the timeless, intellectual atmosphere of Dark Academia. It is designed specifically for university students who require a distraction-free environment to facilitate deep work and high-level synthesis of information.

The aesthetic prioritizes **minimalist rigor**. It avoids the frenetic energy of typical social apps, opting instead for a "Digital Library" atmosphere. The interface should feel like a high-end physical stationery set: precise, tactile, and premium. Key visual drivers include the "Bento Box" layout for modular organization and a subtle integration of glassmorphism to signify advanced AI capabilities without breaking the classic academic feel.

## Colors

The palette is anchored by a high-comfort, low-strain foundation.

*   **Primary (Maroon):** Used exclusively for high-priority actions, progress indicators, and active states. It provides a sense of institutional authority and urgency.
*   **Secondary (Charcoal):** Used for primary text and iconography. It offers better readability than pure black while maintaining a serious tone.
*   **Tertiary (Wood/Coffee):** Used for subtle accents, category tags, or secondary UI elements to warm the interface and lean into the Dark Academia aesthetic.
*   **Background (Cream):** The primary surface color (#FCFBF7), chosen to reduce the harshness of white-light glare during long study sessions.

## Typography

The design system utilizes **Geist** for its technical precision and exceptional legibility at small sizes. The typographic hierarchy is strictly functional.

Large display type is used sparingly for section headers to maintain the minimalist aesthetic. Body text is optimized for long-form reading, utilizing generous line heights to prevent visual crowding. Labels and metadata use uppercase styling with increased letter spacing to provide a clear distinction from body content, mimicking the "archival" labeling found in libraries.

## Layout & Spacing

The layout follows a **Bento-Grid** philosophy, organizing information into clearly defined, modular containers. This allows students to parse complex dashboards (notes, schedules, and AI tools) at a glance.

*   **Grid System:** A 12-column fixed grid on desktop, transitioning to a single-column stack on mobile.
*   **Rhythm:** An 8px base unit governs all padding and margins. 
*   **Bento Logic:** Elements are grouped into cards with a 24px gutter. On desktop, large modules should span 8 columns, while utility widgets span 4.
*   **Margins:** Generous outer margins (32px+) ensure the content feels focused and centered, rather than edge-to-edge.

## Elevation & Depth

This design system rejects heavy drop shadows in favor of structural definition.

*   **1px Borders:** Depth is primarily established through precise 1px borders using a low-opacity Charcoal (#2D2926 at 15%).
*   **Layered Surfaces:** Rather than shadows, use a slightly darker cream or muted wood tone to indicate nested containers.
*   **AI Glassmorphism:** Features driven by AI (e.g., smart summaries or study suggestions) utilize a subtle backdrop blur (12px) and a semi-transparent white fill (opacity 40%). This "frosted glass" effect differentiates dynamic, machine-generated content from static student notes.

## Shapes

The shape language is refined and consistent. While the `roundedness` token is set to 2, specific container rules apply:

*   **Main Containers:** All bento cards and primary modules must use a strict **16px** corner radius.
*   **Internal Elements:** Buttons, input fields, and tags use a smaller 8px radius to create a nested visual hierarchy.
*   **Checkboxes:** These should remain slightly rounded (4px) to feel modern yet functional, avoiding the playfulness of fully circular radio buttons unless for specific selection states.

## Components

*   **Buttons:** Primary buttons are solid Maroon (#800000) with white text. Secondary buttons use the 1px charcoal border with no fill. The hover state should be a subtle shift in background brightness, never a change in border weight.
*   **Bento Cards:** The core component of the design system. Every card features a 1px border and a 16px radius. Titles within cards use `label-sm` for a disciplined, organized look.
*   **Input Fields:** Minimalist design with only a bottom border (2px) in the default state, turning into a full 1px box on focus.
*   **Progress Bars:** Use Maroon for the fill and the secondary Wood tone for the track. They should be thin (4px) and modern.
*   **AI Modules:** Distinguished by the glassmorphism effect. These cards should have a subtle "glow" border (Maroon at 20% opacity) to indicate they are active/processing.
*   **Lists:** High-density, separated by 1px dividers. Use Geist Mono for any numerical data or timestamps to maintain vertical alignment.