# 04_DESIGN_SYSTEM

Version: 2.0

Status: Approved

Priority: Critical

---

# Purpose

This document defines the complete visual language of the portfolio.

Every screen, component, interaction and animation must follow this Design System.

Visual consistency is mandatory.

Whenever implementation decisions involve visual styling, this document is the single source of truth.

---

# Design Principles

The interface must feel:

Elegant

Minimal

Premium

Modern

Readable

Intentional

Sophisticated

Timeless

---

The interface must never feel:

Noisy

Overloaded

Chaotic

Generic

Flashy

Artificial

Trend-driven

---

# Design Philosophy

Design should communicate clarity before decoration.

Every visual decision must improve at least one of the following:

Understanding

↓

Navigation

↓

Hierarchy

↓

Emotion

↓

Identity

If a visual element does not improve one of them,

it should not exist.

---

# Theme System

The portfolio supports two appearance modes.

Dark Theme

↓

Light Theme

Dark Theme is the reference implementation.

Light Theme represents the same product,

never a different visual identity.

Only colors change.

Layout,

spacing,

typography,

motion,

hierarchy,

and components remain identical.

---

# Color System

## Dark Theme

### Background

Primary

#070B14

Secondary

#0F172A

Surface

#111827

Elevated Surface

#1E293B

---

### Brand

Primary Accent

#38BDF8

Secondary Accent

#8B5CF6

Highlight

#22D3EE

Success

#10B981

Warning

#F59E0B

Danger

#EF4444

---

### Typography

Primary Text

#F8FAFC

Secondary Text

#CBD5E1

Muted Text

#94A3B8

Disabled

#64748B

---

### Borders

Soft Border

rgba(255,255,255,0.08)

Strong Border

rgba(255,255,255,0.14)

---

## Light Theme

### Background

Primary

#F8FAFC

Secondary

#F1F5F9

Surface

#FFFFFF

Elevated Surface

#E2E8F0

---

### Brand

Primary Accent

#0284C7

Secondary Accent

#7C3AED

Highlight

#0891B2

Success

#059669

Warning

#D97706

Danger

#DC2626

---

### Typography

Primary Text

#0F172A

Secondary Text

#334155

Muted Text

#64748B

Disabled

#94A3B8

---

### Borders

Soft Border

rgba(15,23,42,0.08)

Strong Border

rgba(15,23,42,0.14)

---

# Color Rules

Primary Accent buttons must always use dark text.

Never white text.

Secondary Accent should never be used for long paragraphs.

Highlight is reserved for small visual emphasis.

Danger,

Warning,

and Success

must only communicate status.

Never branding.

---

# Typography

Primary Font

Space Grotesk

Usage

Display

Hero

Titles

Navigation

Highlights

---

Secondary Font

Inter

Usage

Paragraphs

Descriptions

Cards

Forms

Buttons

Tooltips

---

# Responsive Typography

Typography should scale naturally across screen sizes.

Never create abrupt jumps.

Prefer CSS clamp().

---

# Font Scale

Display

clamp(3rem, 6vw, 4rem)

---

Hero Title

clamp(2.75rem, 5vw, 3.5rem)

---

H1

clamp(2.25rem, 4vw, 3rem)

---

H2

clamp(1.75rem, 3vw, 2.25rem)

---

H3

clamp(1.5rem, 2vw, 1.75rem)

---

Body Large

20px

---

Body

18px

---

Small

16px

---

Caption

14px

---

# Font Weight

Light

300

Regular

400

Medium

500

SemiBold

600

Bold

700

---

# Line Height

Display

110%

---

Headings

120%

---

Body

160%

---

Caption

150%

---

# Letter Spacing

Display

-2%

---

Headings

-1%

---

Body

0%

---

Caption

1%

# Border Radius

Small

8px

---

Medium

16px

---

Large

24px

---

Extra Large

32px

---

Pill

999px

Never introduce additional radius values.

---

# Spacing Scale

The entire interface must use the following spacing scale.

4

8

12

16

24

32

48

64

96

128

No intermediate values should be introduced.

Consistency has priority over flexibility.

---

# Elevation

Elevation communicates hierarchy.

Never decoration.

---

## Shadow Level 1

Used for:

Cards

Small floating elements

```css
0 4px 12px rgba(0,0,0,0.12)
```

---

## Shadow Level 2

Used for:

Dropdowns

Floating panels

Navigation

```css
0 12px 32px rgba(0,0,0,0.18)
```

---

## Shadow Level 3

Used only for:

Dialogs

Modals

Critical overlays

```css
0 24px 64px rgba(0,0,0,0.24)
```

Never use stronger shadows.

---

# Glass Effect

Glass should reinforce hierarchy.

Never become decoration.

---

Opacity

8–12%

---

Background Blur

16px

---

Border

Always visible

---

Shadow

Only Level 1

---

Allowed Usage

Navigation

Appearance Switch

Floating panels

Never use glass across the entire interface.

---

# Motion

Animations communicate state.

Never technical ability.

---

Fast

150ms

---

Default

250ms

---

Slow

500ms

---

Maximum

700ms

Animations longer than 700ms are prohibited.

---

# Easing

Standard

ease-out

---

Entrance

ease-out

---

Exit

ease-in

---

Hover

ease-in-out

Always prefer natural motion.

---

# Responsive Breakpoints

Desktop

1280px and above

---

Laptop

1024px

---

Tablet

768px

---

Mobile

480px

---

Small Mobile

360px

These breakpoints must be used consistently throughout the project.

---

# Grid System

Desktop

12 Columns

Maximum Width

1440px

Content Width

1200px

---

Tablet

8 Columns

---

Mobile

4 Columns

---

Container Padding

Desktop

64px

---

Tablet

32px

---

Mobile

24px

---

# Layout Principles

Every section should have generous breathing space.

Whitespace is part of the design.

Visual rhythm is created by alternating moments of intensity and calm.

Never place two visually heavy sections together.

Preferred rhythm:

Heavy

↓

Light

↓

Heavy

↓

Light

↓

Heavy

---

Sections should naturally occupy most of the viewport,

but only when their content justifies it.

Avoid forcing empty vertical space.

---

# Visual Hierarchy

Every section should have:

One primary focus.

↓

One secondary focus.

↓

Supporting information.

The visitor should never wonder where to look first.

---

# Scroll Experience

Scrolling should feel continuous.

Every transition should feel connected.

The Visual Thread reinforces this continuity.

Scrolling must never feel like changing independent pages.

---

# Reduced Motion

When the user prefers reduced motion:

Remove decorative animations.

Keep only essential transitions.

Hero animations should render immediately in their final state.

The Visual Thread remains visible,

but without animated movement.

Navigation and interactions remain fully functional.


# Buttons

Buttons communicate action.

They should always feel confident,

never aggressive.

---

## Primary Button

Filled

Primary Accent background

Dark text

Medium elevation

Rounded corners

Subtle hover

---

## Secondary Button

Transparent background

Soft border

Primary text

Hover surface

---

## Ghost Button

Transparent

No border

Minimal emphasis

Used only inside navigation,

cards,

or secondary interactions.

---

## Disabled Button

Muted appearance.

No hover.

No animation.

Clearly distinguishable from active buttons.

---

# Forms

Forms should feel lightweight.

Never intimidating.

---

Input Fields

Rounded corners

Soft borders

Clear focus state

Readable typography

Comfortable spacing

---

Validation

Inline validation.

Never wait until submission.

Errors should explain how to fix the problem.

Never blame the user.

---

Focus State

Every interactive element must provide a visible focus indicator.

Focus should always meet WCAG AA contrast requirements.

---

# Cards

Cards are information containers.

They should feel premium,

not decorative.

---

Requirements

Soft border

Rounded corners

Large internal padding

Subtle elevation

No gradients

No heavy shadows

No unnecessary decoration

---

Card Variants

Default

Glass

Elevated

Featured

All variants must share the same spacing,

radius,

and typography system.

---

# Icons

Library

Lucide

---

Style

Outline

Consistent stroke width

Consistent sizing

Never mix icon libraries.

---

Technology Representation

Technology names should be displayed as text chips.

Do not use brand logos.

Technology should support the content,

never dominate it.

---

# Images

Images exist to reinforce information.

Never decoration.

---

Rules

High quality only

Rounded corners

No decorative frames

Optimized for performance

Lazy loaded when appropriate

---

Project Covers

Project covers should communicate the project's domain.

Never use fake screenshots.

Never imitate GitHub.

Never use random gradients as placeholders.

---

# Hover States

Hover communicates interactivity.

Never decoration.

---

Allowed

Small elevation

Border emphasis

Soft glow

Small scale

Cursor feedback

---

Forbidden

Large rotations

Violent movement

Long animations

Random effects

Particle effects

---

# Accessibility

Accessibility is mandatory.

---

Requirements

WCAG AA contrast

Semantic HTML

Keyboard navigation

Visible focus

Screen reader compatibility

Reduced Motion support

Accessible forms

Descriptive labels

Proper heading hierarchy

---

# CSS Variables

The Design System must be implemented using semantic CSS Variables.

Examples

```css
--color-background
--color-surface
--color-elevated

--color-primary
--color-secondary
--color-highlight

--color-text
--color-text-secondary
--color-text-muted

--radius-small
--radius-medium
--radius-large

--spacing-16
--spacing-24
--spacing-32

--shadow-level-1
--shadow-level-2
--shadow-level-3

--duration-fast
--duration-default
--duration-slow
```

Components must consume semantic tokens.

Never hardcoded values.

---

# Tailwind Integration

Tailwind CSS v4 should consume the Design System through semantic CSS Variables.

Components should reference utility classes.

Utility classes should reference semantic tokens.

Semantic tokens should reference CSS Variables.

This creates a single source of truth for every visual decision.

---

# Component Consistency

Every component must follow:

The same spacing scale.

The same typography scale.

The same color system.

The same elevation system.

The same radius system.

The same interaction philosophy.

The same accessibility rules.

The same motion principles.

Consistency is more important than visual variety.

---

# Design Validation

Before introducing a new visual component ask:

Can this component be built using the existing Design System?

↓

Does it reinforce the project's identity?

↓

Does it improve usability?

↓

Does it preserve consistency?

↓

Can it be simplified?

If any answer is "No",

the Design System should evolve first,

never the individual component.

---

# Final Rule

Every visual decision should be intentional.

If a component cannot be implemented using this Design System,

the Design System must evolve.

Not the component.

The Design System is the foundation of the product.

Every implementation must faithfully respect it.
