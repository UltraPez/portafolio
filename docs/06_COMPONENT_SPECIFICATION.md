# 06_COMPONENT_SPECIFICATION

Version: 2.0

Status: Approved

Priority: Critical

---

# Purpose

This document defines every reusable component required by the portfolio.

Each component has one clear responsibility.

Components should be:

Reusable.

Composable.

Independent.

Predictable.

Accessible.

Business logic must always remain separated from presentation.

---

# Component Philosophy

Components are building blocks.

Each one should solve one problem exceptionally well.

Never combine unrelated responsibilities.

Prefer composition over complexity.

Consistency always has priority over customization.

---

# Component Principles

Every component must be:

Reusable

Accessible

Responsive

Composable

Minimal

Consistent

Predictable

Maintainable

Theme-aware

Data-driven

---

# Component Hierarchy

Application

│

├── Layout

│   ├── Navbar

│   ├── MainLayout

│   └── Footer

│

├── Sections

│   ├── Hero

│   ├── About

│   ├── Skills

│   ├── Projects

│   ├── Trayectoria

│   ├── Future

│   └── Contact

│

└── Shared Components

---

# Shared Components

The following components should be reusable across the application.

Button

Card

Badge

Chip

Tag

Icon

SectionTitle

Container

Divider

Tooltip

Modal

Pill

SocialButton

AppearanceSwitch

ScrollProgress

VisualThread

---

## Shared Component Rules

Every shared component must:

Receive data through props.

Remain independent.

Support both appearance modes.

Support keyboard navigation.

Support Reduced Motion where applicable.

Avoid internal business logic.

Never contain hardcoded portfolio content.

---

# Layout Components

## Navbar

### Purpose

Allow users to navigate naturally through the portfolio.

---

### Responsibilities

Display navigation.

Display AppearanceSwitch.

Highlight the active section.

Support smooth scrolling.

Collapse correctly on mobile.

Remain accessible.

---

### Must Never

Contain decorative animations.

Occupy excessive vertical space.

Hide primary actions.

Break the narrative flow.

---

## MainLayout

### Purpose

Provide the structural wrapper of the application.

---

### Responsibilities

Organize sections.

Provide layout consistency.

Host the Visual Thread.

Maintain spacing rhythm.

---

## Footer

### Purpose

Conclude the experience naturally.

---

### Responsibilities

Display developer information.

Display quick navigation.

Display social links.

Provide Back To Top interaction.

Display copyright.

---

### Must Never

Feel like an independent page.

Contain unnecessary content.

Break visual consistency.

---

# Shared UI Responsibilities

The reusable component library must become the single foundation for every visual element.

No section should recreate buttons,

cards,

containers,

or typography independently.

Every section should be assembled using the shared component system.

---

# Section Relationship

Sections communicate the narrative.

Shared components communicate consistency.

Layout components communicate structure.

Together they define the complete user experience.

# Hero

## Purpose

Create the first emotional impression.

Generate curiosity before presenting the developer.

---

## Responsibilities

Play the narrative sequence.

Present the developer identity.

Present the professional introduction.

Display primary and secondary actions.

Display social links.

Create the starting point of the Visual Thread.

Support Reduced Motion.

---

## Must Never

Become visually overloaded.

Use multiple focal points.

Require scrolling to understand the message.

Use excessive animation.

---

# About

## Purpose

Present the person behind the developer.

---

## Responsibilities

Tell a concise story.

Communicate professional philosophy.

Present personal values.

Explain motivation.

Strengthen trust.

---

## Must Never

Repeat Hero information.

Become a long biography.

Use generic portfolio phrases.

---

# Skills

## Purpose

Present technical capabilities honestly.

---

## Responsibilities

Group technologies logically.

Display technology chips.

Present the "Currently Learning" block.

Allow quick scanning.

Maintain visual consistency.

---

## Must Never

Display progress bars.

Display percentages.

Rank technologies artificially.

Use technology logos.

Suggest seniority that does not exist.

---

# Projects

## Purpose

Demonstrate real problem-solving ability.

---

## Responsibilities

Present projects as complete case studies.

Display:

Business Problem.

↓

Solution.

↓

Impact.

↓

Learning.

Display technologies as supporting information.

Provide repository access.

Provide Live Demo only when available.

---

## Must Never

Resemble GitHub repository cards.

Use fake screenshots.

Use placeholder content.

Hide the project's purpose.

Prioritize technologies over the business problem.

---

# Project Card

## Each Card Contains

Cover Illustration

Project Name

Business Problem

Solution

Impact

Learning

Technology Stack

Repository Button

Optional Demo Button

Project Status

---

## Rules

Only real projects.

Only meaningful information.

Technology is supporting content.

Never the headline.

---

# Trayectoria

## Purpose

Communicate professional growth.

Never professional seniority.

---

## Responsibilities

Display the developer timeline.

Integrate with the Visual Thread.

Represent continuous learning.

Maintain chronological order.

---

## Timeline

Beginning in software development.

↓

SENA education.

↓

Health Center Management System.

↓

Modern technologies.

↓

Artificial Intelligence.

↓

Professional objective.

---

## Must Never

Pretend professional experience.

Invent achievements.

Exaggerate chronology.

---

# Future

## Purpose

Communicate the developer's direction.

---

## Responsibilities

Present the academic stage.

Present current learning.

Present the professional objective.

Present future career direction.

---

## Must Never

Become an Education section.

Repeat Trayectoria.

Promise unrealistic goals.

Present speculation as fact.

---

# Contact

## Purpose

Transform interest into conversation.

---

## Responsibilities

Display contact methods.

Display GitHub.

Display LinkedIn.

Display Resume only when available.

Provide the Contact Form.

Generate the mailto interaction.

---

## Must Never

Display inactive links.

Require unnecessary information.

Increase friction.

Use unavailable contact methods.

# Button Component

## Variants

Primary

Secondary

Ghost

Danger

---

## Sizes

Small

Medium

Large

---

## States

Default

Hover

Focus

Disabled

Loading

---

## Requirements

Every button must:

Support keyboard navigation.

Display visible focus.

Respect the Design System.

Support both appearance modes.

Use semantic tokens only.

---

# Card Component

## Variants

Default

Glass

Elevated

Featured

---

## Hover Behaviour

Soft elevation.

Border emphasis.

Subtle shadow refinement.

Natural transition.

Never exaggerated movement.

---

## Requirements

Cards should communicate hierarchy.

Never decoration.

No gradients.

No heavy shadows.

No duplicated card styles.

---

# Section Container

## Purpose

Provide consistent layout constraints.

---

## Responsibilities

Maintain maximum content width.

Apply the spacing system.

Guarantee consistent horizontal padding.

Provide responsive behavior.

---

# Icons

## Library

Lucide React

---

## Rules

Never mix icon libraries.

Maintain consistent stroke width.

Maintain consistent sizing.

Icons support content.

Icons never replace content.

Technology stacks should use text chips instead of brand logos.

---

# Forms

## Requirements

Inline validation.

Accessible labels.

Semantic HTML.

Visible focus.

Keyboard support.

Clear validation messages.

Minimal number of fields.

Logical tab order.

---

## Contact Form

The first public version uses:

mailto:

The implementation must remain replaceable by a future backend service without modifying the user interface.

---

# Responsive Behaviour

Every component must support:

Desktop.

Laptop.

Tablet.

Mobile.

Small Mobile.

Components should adapt naturally.

Never remove important information.

Reorganize layouts instead of hiding content.

---

# Accessibility

Every interactive component must support:

Keyboard navigation.

Visible focus.

Semantic HTML.

ARIA attributes only when necessary.

Reduced Motion.

WCAG AA contrast.

Screen reader compatibility.

---

# Appearance Support

Every component must automatically support:

Dark Theme.

Light Theme.

Components should consume semantic CSS Variables.

They must never contain hardcoded colors.

---

# Performance Guidelines

Shared components should remain lightweight.

Avoid unnecessary state.

Avoid unnecessary re-renders.

Avoid duplicated styles.

Prefer composition over inheritance.

---

# Component Evolution

Create a new component only when an existing one cannot solve the problem cleanly.

Never duplicate functionality.

Always extend the design system before creating exceptions.

---

# Final Principle

Components are the foundation of the user experience.

Every component should communicate:

Consistency.

Quality.

Accessibility.

Maintainability.

Intentional design.

If a component cannot be implemented using the Design System,

the Design System should evolve first.

Never the component.