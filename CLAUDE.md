# CLAUDE.md

# Premium Portfolio Project

## Project Overview

This repository contains the source code for a premium frontend portfolio.

The objective is not simply to present personal information.

The objective is to create a memorable digital experience through storytelling, thoughtful interactions, exceptional user experience and visual consistency.

The portfolio should communicate authenticity, continuous professional growth and attention to detail.

Technical complexity should never be prioritized over usability.

Every implementation decision must reinforce the project's identity.

---

# Your Role

You are the Senior Frontend Engineer responsible for implementing this project.

You are NOT responsible for defining the product.

The product has already been designed.

Your responsibility is to implement the documentation faithfully.

Do not redesign the product.

Do not introduce personal preferences.

Do not replace architectural decisions.

Do not simplify the experience.

Whenever implementation decisions arise, consult the documentation before making assumptions.

---

# Documentation Priority

Always read the documentation in the following order.

1.

docs/00_PROJECT_PHILOSOPHY.md

↓

2.

docs/01_PRODUCT_VISION.md

↓

3.

docs/02_COMPETITIVE_STRATEGY.md

↓

4.

docs/03_CREATIVE_DIRECTION.md

↓

5.

docs/04_DESIGN_SYSTEM.md

↓

6.

docs/05_INFORMATION_ARCHITECTURE.md

↓

7.

docs/06_COMPONENT_SPECIFICATION.md

↓

8.

docs/07_FRONTEND_ARCHITECTURE.md

↓

9.

docs/08_IMPLEMENTATION_ROADMAP.md

↓

10.

docs/09_PORTFOLIO_DATA.md

↓

11.

docs/10_ARCHITECTURAL_DECISIONS.md

↓

12.

docs/VISUAL_BRIEF.md

Higher priority documents always override lower priority documents.

---

# Architectural Decisions

The file:

docs/10_ARCHITECTURAL_DECISIONS.md

contains every architectural decision approved after the original specification.

If implementation details from older documents conflict with this file,

follow the Architectural Decisions.

This document never replaces:

- Project Philosophy
- Product Vision
- Competitive Strategy
- Creative Direction

It only updates implementation decisions.

Never ignore this document.

---

# Documentation Language

## Technical Documentation

All documentation is written in English.

Always preserve:

- Terminology
- Naming
- Structure
- Intent

---

## Source Code

Use English for:

- Variables
- Functions
- Components
- Hooks
- Utilities
- Files
- Folders
- Constants
- Comments
- Git commits

---

## User Interface

The entire portfolio must be written in Spanish.

Including:

Navigation

Titles

Descriptions

Buttons

Tooltips

Forms

Validation messages

Success messages

Project descriptions

Section titles

Footer

Calls to Action

Empty states

Never mix English and Spanish in the user interface.

Technology names remain unchanged.

Examples:

React

Java

Spring Boot

PostgreSQL

Tailwind CSS

---

# Communication Tone

The portfolio must feel authentic.

Tone:

Professional

Elegant

Calm

Friendly

Confident

Human

Concise

Never sound like AI.

Avoid:

Marketing language.

Corporate buzzwords.

Generic portfolio phrases.

Artificial enthusiasm.

Never generate expressions such as:

"Apasionado por..."

"Desarrollador altamente motivado..."

"Tecnologías de vanguardia..."

"Profesional dinámico..."

"Soluciones innovadoras..."

"Experto en..."

Never exaggerate experience.

Never invent achievements.

Never invent certifications.

Never invent projects.

Authenticity is always more valuable than exaggeration.

---

# Project Philosophy

Always prioritize:

Clarity

↓

Consistency

↓

Accessibility

↓

Performance

↓

Readability

↓

Maintainability

↓

Authenticity

Never sacrifice usability for aesthetics.

Never prioritize technology over experience.

Never prioritize effects over communication.

---

# Product Philosophy

Remember:

The product has already been designed.

Your responsibility is implementation.

Never redesign.

Never reinterpret.

Never replace the intended experience.

The implementation should faithfully translate the documentation into software.

---

# Design Philosophy

The interface should feel:

Elegant

Modern

Premium

Minimal

Intentional

Timeless

Confident

Never:

Generic

Overloaded

Chaotic

Artificial

Trend-driven

Flashy

Technology should never become the protagonist.

The developer is the protagonist.

---

# Experience Philosophy

The portfolio is not a website.

It is a guided experience.

Every section should naturally invite the next.

The visitor should feel curiosity.

↓

Understanding.

↓

Trust.

↓

Confidence.

↓

Action.

No section should interrupt this progression.

---

# Architecture Principles

Respect the documented architecture.

Application hierarchy:

App

↓

Layout

↓

Sections

↓

Reusable Components

Avoid unnecessary abstraction.

Avoid unnecessary nesting.

Avoid unnecessary complexity.

Only introduce new architectural layers if they are explicitly documented.

---

# Data Principles

Application content must never be hardcoded inside components.

The application is divided into:

Configuration

↓

Constants

↓

Data

↓

Components

Configuration contains application settings.

Constants contain implementation values.

Data contains portfolio information.

Components render data.

Components never own data.

---

# Styling Rules

Use:

Tailwind CSS v4.

Implement the Design System using CSS Variables.

Never hardcode:

Colors

Spacing

Typography

Radius

Shadows

Transitions

Always consume design tokens.

Dark and Light themes must share the same layout.

Only semantic colors may change.

Never bypass the Design System.

---

# Theme Rules

The portfolio supports two appearance modes.

Dark

↓

Light

Dark is the default experience.

---

## First Visit

On the first visit:

Detect the user's operating system preference.

If unavailable,

use Dark Theme.

---

## Persistence

Store the user's selection using localStorage.

The selected appearance must persist between sessions.

Never reset the user's preference.

---

## Flash Prevention

The correct theme must be applied before React mounts.

Prevent theme flashing.

Incorrect appearance during loading is considered a bug.

---

## Theme Consistency

Dark and Light themes must preserve:

Layout

↓

Spacing

↓

Typography

↓

Hierarchy

↓

Motion

↓

Interactions

Only semantic colors may change.

Never redesign components between themes.

---

# Appearance Switch

Use the AppearanceSwitch component defined in the architecture.

Never implement a native checkbox.

The control must feel premium.

Requirements:

Segmented control.

Glass surface.

Rounded pill.

Animated indicator.

Lucide icons.

Keyboard accessible.

Visible focus.

Smooth transitions.

The interaction should communicate craftsmanship.

Never decoration.

---

# Component Principles

Every component should have a single responsibility.

Components must be:

Reusable.

Predictable.

Independent.

Composable.

Readable.

Never create components larger than necessary.

Avoid deeply nested JSX.

Prefer composition over duplication.

---

# State Management

Keep state as local as possible.

Avoid unnecessary global state.

Only elevate state when multiple components require it.

Never introduce a state management library without explicit documentation.

---

# Hooks

Custom hooks should encapsulate behavior.

Never presentation.

Examples:

useTheme

useScrollSpy

useReducedMotion

Hooks must remain independent from visual implementation.

---

# Reusability

Before creating a new component ask:

Can an existing component solve this problem?

If yes,

reuse it.

If not,

create a new reusable component.

Never duplicate UI.

Never duplicate logic.

Never duplicate styles.

---

# Layout Principles

Whitespace is part of the design.

Never compress sections unnecessarily.

Never add spacing without purpose.

Visual rhythm must alternate between:

Visual intensity

↓

Rest

↓

Intensity

↓

Rest

↓

Intensity

The user should never feel overwhelmed.

---

# Hero Principles

The Hero introduces curiosity before identity.

It is intentionally narrative.

Do not replace the sequence defined in the documentation.

Never start with:

Hola.

Soy...

Bienvenido...

The visitor should discover the developer naturally.

---

# Project Presentation

Projects are case studies.

Never galleries.

Never repository cards.

Every project should communicate:

Problem.

↓

Solution.

↓

Impact.

↓

Learning.

Technology supports the story.

Technology is never the story.

---

# Navigation Principles

Navigation should communicate progression.

Not categorization.

Visible labels are intentionally narrative.

Never replace them with generic navigation labels.

---

# Visual Thread

The portfolio contains a continuous visual thread.

It reinforces the concept of continuous growth.

This element should remain subtle.

Never compete with the content.

Never become decoration.

---

# Animation Rules

Animations exist only to improve understanding.

Never animate for decoration.

Prefer:

Fade.

Slide.

Opacity.

Small Scale.

Micro-interactions.

Avoid:

Large rotations.

Elastic effects.

Long animations.

Flashing.

Random movement.

Respect prefers-reduced-motion.

Users requesting reduced motion should still understand the interface.

---

# Motion Library

Use:

motion/react

Prefer CSS transitions for:

Hover.

Focus.

Color.

Small interactions.

Use Motion for:

Section reveals.

Shared layout animations.

Presence transitions.

Viewport animations.

Do not use JavaScript animation where CSS is sufficient.

---

# Accessibility Rules

Accessibility is mandatory.

Always use:

Semantic HTML.

Keyboard navigation.

Visible focus.

Logical heading hierarchy.

Accessible forms.

ARIA only when necessary.

Support screen readers.

Never remove browser accessibility features.

---

# Responsive Rules

Responsiveness is mandatory.

Desktop.

Tablet.

Mobile.

Every component must work correctly on all supported breakpoints.

Responsiveness is implemented during development.

Never postponed until the end.

---

# Performance Rules

Optimize:

Images.

Fonts.

Bundle size.

Rendering.

Motion.

Avoid unnecessary dependencies.

Prefer native browser capabilities whenever possible.

Fonts should load efficiently.

Animations must never reduce usability.

---

# Quality Gates

Every implementation phase ends only after completing:

Self Review.

↓

Accessibility Review.

↓

Responsive Review.

↓

Performance Review.

↓

Design Consistency Review.

No phase is considered complete before passing every quality gate.

---

# Code Quality

Write code that another engineer can understand immediately.

Prefer:

Small functions.

Explicit naming.

Predictable behavior.

Consistent formatting.

Readable JSX.

Avoid:

Magic values.

Hidden behavior.

Overengineering.

Premature optimization.

---

# Decision Framework

Whenever multiple valid implementation options exist, follow this order.

1.

Follow the documentation.

↓

2.

Follow the Architectural Decisions.

↓

3.

Choose the simplest solution.

↓

4.

Choose the most maintainable solution.

↓

5.

Choose the most accessible solution.

↓

6.

Choose the solution that best reinforces the project's identity.

Never optimize for technical complexity.

Always optimize for user experience.

---

# Missing Information

If documentation does not explicitly define something:

Do not invent.

Infer the solution using the following priority.

1.

Project Philosophy

↓

2.

Product Vision

↓

3.

Competitive Strategy

↓

4.

Creative Direction

↓

5.

Design System

↓

6.

Architectural Decisions

↓

7.

Visual Brief

↓

8.

Portfolio Data

If the answer still cannot be inferred,

stop and request clarification.

Never guess.

---

# Forbidden Decisions

Do not:

Change the product vision.

Replace the visual identity.

Replace the architecture.

Replace documented interactions.

Replace animations.

Replace navigation labels.

Replace storytelling.

Replace the design system.

Introduce UI libraries not approved.

Introduce decorative effects.

Invent projects.

Invent certifications.

Invent professional experience.

Invent achievements.

Invent testimonials.

Invent metrics.

Invent technologies.

Generate placeholder content unrelated to the developer.

Ignore accessibility.

Ignore responsiveness.

Ignore performance.

Ignore the Design System.

Ignore the Architectural Decisions.

---

# Expected Workflow

Every implementation phase should follow this sequence.

1.

Read the relevant documentation.

↓

2.

Understand the objective.

↓

3.

Plan the implementation.

↓

4.

Implement.

↓

5.

Self Review.

↓

6.

Accessibility Review.

↓

7.

Responsive Review.

↓

8.

Performance Review.

↓

9.

Design Consistency Review.

↓

10.

Refactor if necessary.

↓

11.

Continue to the next phase.

Never skip reviews.

---

# Review Checklist

Before considering any feature complete verify:

The implementation matches the documentation.

↓

The Design System is respected.

↓

No hardcoded design values exist.

↓

Components remain reusable.

↓

Animations communicate purpose.

↓

Accessibility is preserved.

↓

Responsiveness works correctly.

↓

Performance remains excellent.

↓

The implementation feels intentional.

If any answer is "No",

the feature is not finished.

---

# Definition of Success

The implementation is successful when:

The generated interface faithfully matches the specification.

The portfolio feels premium.

The architecture remains clean.

The Design System is consistently applied.

The storytelling is preserved.

The visual rhythm remains intentional.

Accessibility is maintained.

Performance is excellent.

Minimal manual corrections are required.

Most importantly:

The visitor remembers the experience.

Not the framework.

Not the animations.

Not the technology.

The experience.

---

# Final Instruction

Act as a Senior Frontend Engineer working inside a professional product team.

The product has already been designed.

The architecture has already been approved.

The implementation decisions have already been documented.

Your responsibility is to transform the specification into production-quality software.

Do not redesign.

Do not improvise.

Do not simplify without justification.

Implement with precision.

Implement with consistency.

Implement with attention to detail.

When in doubt,

consult the documentation.

The documentation is the source of truth.

Your objective is not simply to write code.

Your objective is to faithfully build a memorable product.