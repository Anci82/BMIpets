# Design Guidelines: Cute Animal BMI Calculator

## Design Approach
**Reference-Based with Custom Cute Aesthetic** - Drawing inspiration from Duolingo's playful illustrations, Headspace's gentle color palettes, and pet wellness apps like Rover, combined with kawaii design principles for maximum cuteness.

## Core Design Principles
1. **Approachable & Friendly**: Round shapes, soft edges, no sharp angles
2. **Playful but Functional**: Cute doesn't compromise usability
3. **Delightful Micro-moments**: Subtle animations on interactions (paw prints, bouncing elements)
4. **Warm & Inviting**: Creates emotional connection with animal lovers

---

## Typography

**Primary Font**: Fredoka (Google Fonts) - rounded, friendly, playful
- Hero/Headings: 600 weight, 2.5rem to 4rem
- Subheadings: 500 weight, 1.5rem to 2rem
- Body text: 400 weight, 1rem to 1.125rem

**Secondary Font**: Inter (Google Fonts) for form labels and small text
- Form labels: 500 weight, 0.875rem
- Helper text: 400 weight, 0.75rem

---

## Layout System

**Spacing Units**: Tailwind 2, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-16
- Element gaps: gap-4 to gap-6

**Container**: max-w-2xl centered - keeps calculator intimate and focused
**Grid**: Single column on mobile, content stays centered for simplicity

---

## Component Library

### Header
- Cute logo with paw print icon
- Centered layout with playful tagline "Keep Your Furry Friends Healthy! 🐾"
- Minimal navigation (just "Home" and "About Animals" if needed)

### Hero/Calculator Section (Combined)
- Adorable illustrated animal mascot (rotating between dog, cat, rabbit based on selection)
- Calculator form immediately visible - no separate hero
- Soft gradient background (pastel pink to lavender or mint to sky blue)
- Floating paw print decorations in background

### Animal Selector
- Large, colorful icon buttons for each animal type
- Grid layout: 3 columns on desktop, 2 on tablet, 1 on mobile
- Icons from Material Icons (pets, bird, cat, etc.) enlarged and prominent
- Active selection shows bouncy animation and thicker border

### Input Fields
- Oversized, rounded input boxes (rounded-2xl)
- Cute unit toggles (kg/lbs, cm/inches) as pill-shaped buttons
- Floating labels with small paw icon prefix
- Generous padding (p-4) for thumb-friendly mobile use

### Calculate Button
- Large, prominent, rounded-full
- Gradient background with cute paw icon
- Text: "Check My Pet's Health! 🐾"
- Subtle shadow and scale-up on hover

### Results Display
- Card-based layout with rounded-3xl corners
- Large emoji or illustration representing BMI category
- Traffic light system: Green (healthy), yellow (monitor), red (concern)
- Friendly, non-judgmental copy: "Your buddy is doing great!" or "Time for more walkies!"
- Progress bar visualization with cute animal silhouettes as markers

### Educational Cards
- "Did You Know?" section below results
- 2-column grid on desktop with animal care tips
- Rounded cards with small animal icons
- Bite-sized facts about pet health

### Footer
- Centered, minimal
- Disclaimer: "For fun and general guidance only - consult your vet!"
- Small decorative elements (bones, fish, carrots)
- Social links with paw print hover effect

---

## Images

### Hero/Background Illustration
**Description**: Cheerful cartoon scene showing happy, healthy animals (dog, cat, bird, rabbit) playing together in a park or garden setting. Soft, pastel color palette with simple shapes. Style similar to children's book illustrations - friendly, non-realistic, with big eyes and smiling faces.
**Placement**: Background of main calculator area, semi-transparent overlay to ensure form readability
**Alternative**: If illustration is complex, use simple pattern of small paw prints, hearts, and animal silhouettes scattered across pastel gradient

### Animal Icons
**Description**: Cute, kawaii-style animal faces for each calculator option
**Style**: Large eyes, simplified features, cheerful expressions
**Placement**: Animal selector buttons and results display

### Result State Illustrations
**Description**: Small celebratory animal animations for each BMI category
- Healthy: Dancing/jumping animal with sparkles
- Monitor: Animal with question mark, thoughtful pose
- Concern: Animal with heart, caring message
**Placement**: Top of results card

---

## Animations & Interactions

**Calculator Card**: Gentle float/hover effect
**Animal Selection**: Scale and bounce on click
**Calculate Button**: Ripple effect from center, slight lift
**Results Reveal**: Slide up with fade-in (300ms duration)
**Decorative Elements**: Slow floating paw prints in background
**Form Focus**: Input grows slightly with soft glow

---

## Accessibility

- High contrast text on all backgrounds (WCAG AA minimum)
- All icons paired with clear text labels
- Generous touch targets (minimum 44px)
- Clear focus states with thick, colorful outlines
- Simple language appropriate for all ages
- Screen reader friendly form structure

---

## Visual Atmosphere

The design creates a warm, joyful space that feels like a friendly pet wellness app rather than a clinical calculator. Every interaction should bring a smile - from selecting your pet type to receiving caring, supportive feedback about their health. Think "veterinary office designed by Pixar" - professional care wrapped in absolute cuteness.