# 07_FRONTEND_ARCHITECTURE

Version: 2.0

Status: Approved

Priority: Critical

---

# Purpose

This document defines the complete frontend architecture of the portfolio.

Its objective is to establish a scalable,

maintainable,

predictable,

and easy-to-understand architecture.

Every implementation must respect this architecture.

---

# Architectural Principles

The architecture must be:

Simple

Modular

Scalable

Reusable

Readable

Maintainable

Predictable

Data-driven

Theme-aware

Accessibility-first

---

# Technology Stack

Framework

React

---

Build Tool

Vite

---

Language

JavaScript

---

Styling

Tailwind CSS v4

---

Theme System

CSS Variables

Semantic Design Tokens

---

Animations

motion/react

---

Icons

Lucide React

---

Package Manager

npm

---

# Application Type

Single Page Application (SPA)

The portfolio consists of one continuous scrolling experience.

React Router is intentionally omitted.

Routing should only be introduced if multiple independent pages become necessary in future versions.

---

# Application Architecture

The application follows a simple hierarchy.

App

↓

Layout

↓

Sections

↓

Reusable Components

This hierarchy minimizes unnecessary abstraction while remaining scalable.

---

# Project Structure

```

src/

├── assets/

│ ├── images/

│ └── illustrations/

│

├── components/

│ ├── layout/

│ ├── sections/

│ └── ui/

│

├── config/

│

├── constants/

│

├── data/

│

├── hooks/

│

├── styles/

│

├── utils/

│

├── App.jsx

└── main.jsx

```

No Pages layer should exist.

No Services layer should exist during Version 1.

---

# Folder Responsibilities

## assets

Contains static resources.

Images.

Illustrations.

Future optimized assets.

---

## components

Contains every React component.

Divided into:

layout

↓

sections

↓

ui

---

## config

Contains application configuration.

Examples:

site.js

theme.js

language.js

---

## constants

Contains immutable values.

Examples:

navigation.js

motion.js

breakpoints.js

links.js

---

## data

Contains every piece of portfolio content.

Components should never own content.

---

## hooks

Contains reusable React logic.

Hooks never render UI.

---

## styles

Contains:

globals.css

Theme Variables

Tailwind entry point

Global utility classes

---

## utils

Pure helper functions.

No React code.

No business logic.

Only reusable utilities.

---

# Theme Architecture

Appearance is controlled globally.

Components consume semantic tokens.

Components never know whether Dark or Light Theme is active.

Only CSS Variables change between themes.

The component tree remains identical.

---

# Configuration Layer

Configuration describes the application.

Never the portfolio content.

Examples:

Application name.

Language.

Storage keys.

Theme defaults.

External configuration.

Configuration should remain immutable during runtime.

---

# Constants Layer

Constants describe application behavior.

Examples:

Navigation labels.

Animation durations.

Breakpoints.

Scroll offsets.

External links.

Constants must never contain portfolio content.
```

# Data Architecture

The portfolio follows a data-driven architecture.

UI and content remain completely separated.

Every visible text shown in the application must originate from the `data` directory.

Components should consume data.

Components should never define portfolio content.

---

## Data Structure

```
data/

profile.js

about.js

skills.js

projects.js

timeline.js

future.js

social.js
```

---

## Responsibilities

### profile.js

Developer identity.

Professional title.

Hero content.

CTA labels.

---

### about.js

Story.

Professional philosophy.

Personal values.

---

### skills.js

Technology categories.

Technology list.

Currently Learning.

---

### projects.js

Case studies.

Project information.

Repository links.

Optional demo links.

---

### timeline.js

Trayectoria milestones.

Chronological progression.

---

### future.js

Academic stage.

Professional objective.

Career direction.

Current learning.

---

### social.js

Email.

GitHub.

LinkedIn.

Resume.

---

# Component Organization

Components are organized by responsibility.

Never by page.

```
components/

layout/

Navbar

Footer

MainLayout

VisualThread

sections/

Hero

About

Skills

Projects

Trayectoria

Future

Contact

ui/

Button

Card

Badge

Chip

SectionTitle

Container

Divider

Tooltip

Modal

Pill

SocialButton

AppearanceSwitch

ScrollProgress
```

---

# Separation of Responsibilities

## Components

Presentation.

---

## Data

Content.

---

## Hooks

Reusable behavior.

---

## Config

Application configuration.

---

## Constants

Application behavior.

---

## Utils

Pure utility functions.

---

Every layer has one responsibility.

---

# Naming Convention

## Components

PascalCase

Examples

HeroSection.jsx

ProjectCard.jsx

AppearanceSwitch.jsx

Navbar.jsx

---

## Hooks

camelCase beginning with "use"

Examples

useTheme()

useScrollSpy()

useReducedMotion()

---

## Functions

camelCase

Examples

formatDate()

scrollToSection()

---

## Variables

camelCase

---

## Constants

UPPER_SNAKE_CASE

---

## Files

PascalCase for components.

camelCase for utilities,

hooks,

configuration,

and data.

---

# Import Order

1.

React

2.

External libraries

3.

Configuration

4.

Constants

5.

Internal components

6.

Hooks

7.

Data

8.

Utilities

9.

Styles

Maintain the same order throughout the project.

---

# Component Rules

Each component should solve one problem.

Extract repeated UI.

Extract repeated behavior.

Avoid duplicated logic.

Avoid duplicated styling.

Avoid hardcoded content.

Favor composition over inheritance.

Keep components small and predictable.

---

# State Management

Prefer local state.

Lift state only when necessary.

Avoid unnecessary global state.

The application should remain mostly stateless.

Appearance state is handled by the AppearanceSwitch and persisted through localStorage.

---

# Props

Props should be explicit.

Avoid deeply nested props.

Avoid prop drilling whenever reasonable.

Pass only the data required by the component.

Group related values only when it improves readability.

---

# Custom Hooks

Create hooks only when behavior is reused.

Hooks should never render UI.

Hooks should never contain presentation logic.

Expected hooks include:

useTheme()

useScrollSpy()

useReducedMotion()

Hooks should remain focused,

small,

and reusable.

# Styling Strategy

Tailwind CSS v4 is the primary styling solution.

Every visual value should originate from the Design System.

Components should consume semantic tokens,

never hardcoded values.

---

## CSS Variables

The application uses semantic CSS Variables.

Examples:

--color-background

--color-surface

--color-elevated

--color-primary

--color-secondary

--color-highlight

--color-text

--color-border

--radius-medium

--shadow-level-1

--duration-default

Components should never reference hexadecimal values directly.

Only semantic tokens.

---

## Tailwind Integration

Tailwind CSS v4 consumes semantic CSS Variables.

The relationship is:

Design System

↓

CSS Variables

↓

Tailwind Utilities

↓

React Components

This guarantees visual consistency across the entire application.

---

# Motion Architecture

Motion should communicate state,

never spectacle.

---

## Responsibilities

motion/react is responsible for:

Hero narrative.

Section entrance animations.

Visual Thread transitions.

Scroll-based reveals.

Layout transitions.

---

## CSS Responsibilities

CSS handles:

Hover effects.

Focus transitions.

Opacity changes.

Color transitions.

Microinteractions.

Always prefer CSS whenever JavaScript is unnecessary.

---

## Reduced Motion

When Reduced Motion is enabled:

Hero immediately displays its final state.

Visual Thread becomes static.

Decorative animations are removed.

Navigation remains fully functional.

Essential transitions remain.

Accessibility always has priority over visual effects.

---

# Accessibility

Accessibility is mandatory.

Every implementation must satisfy WCAG AA requirements.

---

## Requirements

Semantic HTML.

Keyboard navigation.

Visible focus.

Logical heading hierarchy.

Accessible forms.

Proper labels.

ARIA attributes only when necessary.

Reduced Motion support.

Color contrast validation.

Screen reader compatibility.

---

# Performance Strategy

Performance should be considered from the beginning.

Never postpone optimization until the final phase.

---

## Guidelines

Optimize images.

Lazy load non-critical assets.

Minimize bundle size.

Avoid unnecessary dependencies.

Avoid unnecessary renders.

Memoize only when justified.

Keep components lightweight.

Use SVG illustrations whenever possible.

Prefer CSS over JavaScript for simple visual effects.

---

# Scalability

The architecture should allow future growth without restructuring the application.

Possible future additions include:

Blog.

CMS integration.

Multiple languages.

Additional appearance modes.

Backend contact service.

REST API integration.

Admin panel.

Every future feature should integrate into the existing architecture,

never replace it.

---

# Code Quality

Readable code has priority over clever code.

Consistency has priority over personal preference.

Explicit code has priority over implicit behavior.

Small components have priority over large abstractions.

Every implementation should be easy to understand for another developer.

---

# Documentation

Code should remain largely self-explanatory.

When clarification is necessary,

prefer concise JSDoc comments.

Shared components,

custom hooks,

and utility functions should include documentation when their behavior is not immediately obvious.

Avoid redundant comments that simply describe what the code already expresses.

---

# Final Principle

The frontend architecture exists to make future development easier,

not more complicated.

Every architectural decision should improve:

Readability.

Maintainability.

Scalability.

Accessibility.

Performance.

Consistency.

If a new feature requires restructuring large parts of the application,

the architecture should evolve first.

Never compromise the architecture simply to implement a feature more quickly.
