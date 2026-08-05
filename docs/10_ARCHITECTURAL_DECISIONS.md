# 10_ARCHITECTURAL_DECISIONS

Version: 2.0

Status: Approved

Priority: Critical

---

# Purpose

This document records every architectural and implementation decision approved after the original project specification.

The project evolved through multiple architecture reviews, UX evaluations and implementation planning sessions.

Some implementation details defined in earlier documents were intentionally refined to improve usability, scalability and product quality.

Those refinements are documented here.

This document exists to eliminate ambiguity between the original specification and the final approved implementation.

---

# Scope

This document DOES NOT replace:

- Project Philosophy
- Product Vision
- Competitive Strategy
- Creative Direction

Those documents remain the foundation of the project.

Instead, this document records implementation decisions approved after those documents were written.

Whenever an implementation detail conflicts with a previous document, this document takes precedence.

---

# Reading Priority

The complete documentation must be read in the following order.

1.

00_PROJECT_PHILOSOPHY

↓

2.

01_PRODUCT_VISION

↓

3.

02_COMPETITIVE_STRATEGY

↓

4.

03_CREATIVE_DIRECTION

↓

5.

04_DESIGN_SYSTEM

↓

6.

05_INFORMATION_ARCHITECTURE

↓

7.

06_COMPONENT_SPECIFICATION

↓

8.

07_FRONTEND_ARCHITECTURE

↓

9.

08_IMPLEMENTATION_ROADMAP

↓

10.

09_PORTFOLIO_DATA

↓

11.

10_ARCHITECTURAL_DECISIONS

↓

12.

11_DEFINITION_OF_DONE

↓

13.

VISUAL_BRIEF

This document updates implementation decisions only.

It never replaces the project's philosophy.

---

# Decision 01

## Experience Section

### Previous Situation

The original documentation contained a traditional Experience section.

However, the developer does not yet have formal professional experience.

Displaying an empty section or placeholder content contradicts the project's philosophy of authenticity.

---

### Decision

The Experience section is permanently removed.

It is replaced by a new section named:

Trayectoria

---

### Internal Architecture

Internal component name:

JourneySection

Visible section title:

Trayectoria

---

### Purpose

Instead of communicating years of experience,

the portfolio communicates professional growth.

The objective is to show evolution.

Not seniority.

---

### Timeline

The section represents the following journey.

Beginning in software development

↓

SENA education

↓

Health Center project

↓

Learning modern technologies

↓

Artificial Intelligence applied to software development

↓

Professional objective

---

### Design Goal

Visitors should perceive continuous growth.

Never exaggerated experience.

---

# Decision 02

## Certifications

### Previous Situation

The original architecture included a Certifications section.

The developer currently has no certifications available for publication.

Displaying placeholder content would violate the authenticity principle.

---

### Decision

The Certifications section is removed from the first public version.

The architecture must remain prepared to support certifications in future versions.

No structural changes should be required when certifications are added.

---

### Implementation

The navigation must not contain Certifications.

The data structure may exist internally but no Certifications section should be rendered until real content exists.

---

# Decision 03

## Future Section

### Previous Situation

The original documentation defined an Education section.

During product review it became clear that the developer's academic stage is only one part of a broader professional journey.

---

### Decision

Education evolves into a broader section named:

Future

---

### Internal Architecture

Internal component name:

FutureSection

Visible navigation label:

Hacia dónde voy

---

### Content

The section combines:

Current academic stage

↓

Current learning

↓

Professional objective

↓

Future career direction

Education becomes one element of the story.

Not the entire story.

---

### Objective

The visitor should understand where the developer is today.

And where the developer is intentionally heading.

---

# Decision 04

## Theme System

### Previous Situation

The original Design System only defined a Dark Theme.

The Product Vision listed Dark Mode as a functional objective.

No complete Light Theme existed.

---

### Decision

The portfolio supports two appearance modes.

Dark Theme

↓

Light Theme

---

### Default Theme

Dark Theme is the default experience.

---

### First Visit

On the first visit:

Detect the operating system preference.

If unavailable,

use Dark Theme.

---

### Persistence

Store the selected appearance using localStorage.

The user's preference must persist between sessions.

---

### Flash Prevention

The correct appearance must be applied before React mounts.

An initialization script must execute inside the document head.

Theme flashing is unacceptable.

---

### Theme Philosophy

The two themes represent the same product.

Never two different designs.

Layout remains identical.

Spacing remains identical.

Typography remains identical.

Animations remain identical.

Only colors change.

---

### Design Tokens

The complete Dark Theme and Light Theme color palettes are defined exclusively inside:

04_DESIGN_SYSTEM

No implementation may invent additional color values.

---

# Decision 05

## Appearance Switch

### Previous Situation

The original architecture proposed a ThemeToggle component.

The project later evolved into a broader appearance system.

---

### Decision

Rename the component internally to:

AppearanceSwitch

---

### Reason

The new name allows future appearance modes without changing the architecture.

Examples:

High Contrast

Presentation Mode

Future themes

---

### User Interface

Visible labels:

Claro

Oscuro

Presented as a premium segmented control.

---

### Interaction

Requirements:

Glass surface

Rounded pill shape

Animated sliding indicator

Lucide icons

Keyboard accessible

Visible focus

250ms interaction

500ms appearance transition

The selector should feel like part of the Design System.

Never like a browser control.

---

# Decision 06

## Tailwind CSS v4

### Previous Situation

The original implementation plan proposed Tailwind CSS v3.

During implementation planning the architecture evolved to Tailwind CSS v4.

---

### Decision

The project uses:

Tailwind CSS v4

---

### CSS Variables

The Design System must be implemented using semantic CSS Variables.

Example:

--color-background

--color-surface

--color-primary

--color-text

Never hardcode color values inside components.

---

### Theme Mapping

Dark and Light themes share identical semantic tokens.

Only the values assigned to those tokens change.

Component code must never know which theme is currently active.

---

### Objective

Completely separate:

Visual Design

↓

Component Implementation

---

# Decision 07

## Application Architecture

### Previous Situation

The original architecture proposed:

Pages

Layouts

Components

Although the portfolio is a Single Page Application.

---

### Decision

Simplify the architecture.

Final hierarchy:

App

↓

Layout

↓

Sections

↓

Reusable Components

---

### Objective

Reduce unnecessary abstraction.

Improve readability.

Maintain scalability.

---

### Final Structure

src/

assets/

components/

config/

constants/

data/

hooks/

styles/

utils/

App.jsx

main.jsx

---

No Pages layer should exist unless multiple routes become necessary.

# Decision 08

## Configuration Layer

### Decision

Separate application configuration from application content.

---

### config/

Contains:

Developer name

Application title

Theme configuration

Language

Locale

External URLs

Storage keys

---

Configuration never belongs inside React components.

Configuration should only contain application settings.

Never portfolio content.

---

# Decision 09

## Constants Layer

### Decision

Create a dedicated constants directory.

---

### constants/

Contains:

Navigation items

Animation durations

Breakpoints

Application constants

External links

---

Configuration

↓

Constants

↓

Data

must remain completely independent.

---

### Objective

Application behavior should be configurable without modifying components.

Constants should never contain portfolio content.

---

# Decision 10

## Data Layer

### Decision

All portfolio information must live inside:

src/data

---

### Examples

profile.js

about.js

skills.js

projects.js

timeline.js

future.js

social.js

---

### Objective

Updating portfolio information should never require editing components.

Components consume data.

Components never own data.

---

# Decision 11

## Navigation

### Previous Situation

Traditional navigation labels.

Home

↓

About

↓

Skills

↓

Projects

↓

Education

↓

Contact

---

### Decision

Navigation becomes narrative.

Inicio

↓

Mi historia

↓

Lo que he aprendido

↓

Lo que he construido

↓

Hacia dónde voy

↓

Hablemos

---

### Narrative Structure

The complete page order becomes:

Hero

↓

About

↓

Skills

↓

Projects

↓

Trayectoria

↓

Future

↓

Contact

↓

Footer

---

### Trayectoria

Trayectoria intentionally does not appear in the navigation.

It acts as a narrative transition between Projects and Future.

Its objective is preserving the emotional rhythm of the experience without interrupting navigation.

---

### Objective

Visitors should feel they are exploring a story.

Not browsing independent sections.

---

### Internal Architecture

Internal component names remain in English.

Only visible labels are translated into Spanish.

---

# Decision 12

## Hero Experience

### Previous Situation

The Hero introduced the developer immediately.

---

### Decision

The Hero becomes the opening scene of the experience.

---

### Narrative

...

↓

¿Qué hace...

↓

...memorable...

↓

...a un desarrollador?

↓

(short pause)

↓

Nunca dejar de aprender.

↓

Jhoan Alexander Guevara Adrada

↓

Professional introduction

(from 09_PORTFOLIO_DATA)

↓

Primary CTA

↓

Secondary CTA

---

### Timing

The complete narrative sequence should finish within approximately 2.5 seconds.

The visitor should understand the portfolio immediately afterwards.

---

### Reduced Motion

When Reduced Motion is enabled,

the Hero should immediately display its final state without progressive animation.

---

### Objective

Generate curiosity before introducing the developer.

---

### Animations

Elegant.

Minimal.

Intentional.

Never dramatic.

Never distracting.

---

# Decision 13

## Project Presentation

### Previous Situation

Projects resembled repository cards.

---

### Decision

Projects become case studies.

---

### Structure

Problem

↓

Solution

↓

Impact

↓

Learning

---

### Technologies

Technology is supporting information.

Never the headline.

---

### Covers

Project covers must visually represent the project's domain.

Never use random gradients.

Never fake screenshots.

Never imitate GitHub cards.

---

### First Public Version

The first public version intentionally contains a single project.

Instead of multiple cards,

the portfolio presents one complete case study.

Filtering,

categories,

featured projects,

and pagination

are intentionally postponed until additional projects exist.

Quality has priority over quantity.

---

# Decision 14

## Visual Thread

### Decision

Introduce a continuous visual element across the entire experience.

---

### Purpose

Reinforce the idea of continuous growth.

Connect sections naturally.

Guide visual attention.

---

### Behaviour

Hero

↓

About

↓

Skills

↓

Projects

↓

Trayectoria

↓

Future

↓

Contact

---

### Design

Very subtle.

Low opacity.

Brand accent.

Never decorative.

Never distracting.

---

### Implementation

The Visual Thread is part of the experience,

not a decorative element.

It should visually evolve into the Trayectoria section and continue naturally afterward.

It must support Reduced Motion without affecting usability.

# Decision 15

## Microinteractions

### Decision

Every interaction must communicate craftsmanship.

---

### Buttons

Soft hover.

Subtle elevation.

Natural transitions.

---

### Cards

Small lift.

Border emphasis.

Shadow refinement.

---

### Navigation

Smooth active indicator.

Elegant hover.

No exaggerated movement.

---

### Icons

Minimal movement.

Never decorative.

---

### Objective

Movement reinforces quality.

Movement never becomes the attraction.

Every interaction should feel intentional.

---

# Decision 16

## Quality Gates

Every implementation phase must finish only after passing all quality reviews.

---

### Technical Review

No console errors.

No console warnings.

Clean architecture.

Readable code.

No duplicated logic.

---

### Accessibility Review

Keyboard navigation.

Visible focus.

Semantic HTML.

ARIA only where necessary.

WCAG AA contrast.

Reduced Motion support.

Accessible forms.

---

### Responsive Review

Desktop.

Tablet.

Mobile.

No horizontal scrolling.

Comfortable touch targets.

Readable typography.

---

### Performance Review

Optimized assets.

Minimal bundle size.

Fast loading.

Efficient rendering.

No unnecessary dependencies.

---

### Design Review

Consistent spacing.

Consistent typography.

Consistent hierarchy.

Consistent animations.

Consistent visual rhythm.

Design System fully respected.

---

No implementation phase is considered complete before passing every quality gate.

---

# Decision 17

## Specification Freeze

The specification is officially frozen.

No architectural changes should be introduced during implementation.

Only implementation work is expected.

Future improvements must always be documented as additional Architectural Decisions.

Historical documents should never be rewritten to represent future decisions.

This preserves traceability throughout the project's evolution.

---

# Decision 18

## Final Evaluation Framework

The completed portfolio must satisfy every evaluation question defined in:

02_COMPETITIVE_STRATEGY

For every major implementation ask:

Does this reinforce the project's identity?

↓

Would another AI generate exactly the same solution?

↓

Does this improve usability?

↓

Does this improve memorability?

↓

Can it be simplified?

---

If a feature fails these questions,

it should be redesigned or removed.

---

# Decision 19

## Contact Form

### Decision

The first public version does not implement a backend contact service.

The contact form uses:

mailto:

with a prefilled subject and message.

---

### Objective

Provide a functional contact method while keeping the architecture simple.

The application remains prepared for future backend integration without requiring architectural changes.

---

### Future Compatibility

A dedicated contact service may be introduced in future versions.

The Contact component should be designed so the transport mechanism can be replaced without modifying the user interface.

---

# Decision 20

## First Public Release Scope

### Decision

The first public version intentionally contains one featured project.

Instead of presenting multiple cards,

the portfolio presents a complete case study.

Filtering.

Categories.

Featured project selectors.

Pagination.

Multiple project layouts.

are intentionally postponed until additional real projects exist.

---

### Objective

Quality has priority over quantity.

Every published project should strengthen the developer's credibility.

Never fill the portfolio with incomplete or low-quality work simply to increase the number of projects.

---

# Final Principle

The project is no longer evolving conceptually.

Only implementation remains.

Every architectural decision has been documented.

Every visual decision has been justified.

Every implementation should follow these decisions exactly.

The objective is not simply to build a portfolio.

The objective is to build a memorable experience that communicates authenticity,

continuous growth,

professional quality,

and thoughtful software engineering.

Future changes must always be recorded as new Architectural Decisions instead of modifying historical decisions.

This preserves consistency,

traceability,

maintainability,

and long-term evolution of the project.