# 05_INFORMATION_ARCHITECTURE

Version: 2.0

Status: Approved

Priority: Critical

---

# Purpose

This document defines the complete Information Architecture of the portfolio.

It specifies:

- Every section
- Every piece of information
- The hierarchy of the content
- The relationship between all areas of the application

Every screen, section and component must follow this architecture.

---

# Information Architecture Principles

The architecture must be:

Simple

Logical

Progressive

Scannable

Memorable

Intentional

Information should be progressively revealed.

Users should never feel overwhelmed.

Every section must naturally lead to the next.

---

# Narrative Flow

The portfolio is not a collection of independent sections.

It is one continuous experience.

The visitor should progressively move through the following emotional stages.

Curiosity

↓

Understanding

↓

Trust

↓

Evidence

↓

Growth

↓

Future

↓

Conversation

---

# Navigation Structure

Visible Navigation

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

Internal Page Structure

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

## Navigation Rules

Trayectoria intentionally does not appear inside the navigation.

It is an experiential transition between Projects and Future.

Its purpose is preserving the narrative rhythm of the portfolio.

Navigation should never interrupt the storytelling.

---

# Section 01 — Hero

## Purpose

Capture attention immediately.

Generate curiosity before introducing the developer.

---

## Primary Question

Who is this person?

---

## Content

• Hero Narrative

• Full Name

• Professional Title

• Professional Introduction

• Primary CTA

• Secondary CTA

• Social Links

• Background Illustration

---

## Narrative Structure

Question

↓

Reflection

↓

Answer

↓

Developer

↓

Call To Action

---

## Rules

The complete Hero sequence should finish within approximately 2.5 seconds.

When Reduced Motion is enabled,

the Hero immediately displays its final state.

Only one primary action should exist.

Avoid long paragraphs.

The visitor should understand the portfolio within five seconds.

---

# Section 02 — About

## Purpose

Create a personal connection.

---

## Primary Question

Who are you beyond your technical skills?

---

## Content

• Professional Summary

• Personal Story

• Working Philosophy

• Personal Values

• Professional Goals

• Optional Profile Photograph

---

## Rules

Focus on personality.

Never repeat information already presented in Hero.

Communicate authenticity.

Avoid generic descriptions.

Every paragraph should reinforce trust.

---

# Section 03 — Skills

## Purpose

Present technical capabilities.

---

## Primary Question

What can this developer build?

---

## Categories

Frontend

Backend

Databases

Tools

Currently Learning

---

## Each Skill Contains

• Name

• Category

• Short Description (optional)

---

## Currently Learning

This block communicates continuous growth.

Examples include:

React

Angular

Spring Boot

Jakarta EE

Artificial Intelligence

Software Architecture

Prompt Engineering

---

## Rules

Never use:

Progress bars

Percentages

Stars

Artificial rankings

Technology logos

Technology should support the narrative.

Never become the focus.

---

# Section 04 — Projects

## Purpose

Demonstrate real capability.

---

## Primary Question

Can this developer solve real problems?

---

## Presentation

Projects are presented as complete case studies.

Never as repository cards.

---

## Each Project Contains

• Name

• Cover Illustration

• Business Problem

• Solution

• Impact

• Learning

• Technologies

• GitHub Repository

• Live Demo (optional)

• Status

---

## Rules

Projects are the most important section of the portfolio.

Quality always has priority over quantity.

The first public version intentionally contains one complete case study.

Filtering,

categories,

featured projects,

and pagination

are intentionally omitted until additional real projects exist.

---

# Section 05 — Trayectoria

## Purpose

Communicate professional growth.

Not professional seniority.

---

## Primary Question

How has this developer evolved?

### Content

The section represents the developer's journey through meaningful milestones.

Each milestone communicates growth,

never seniority.

---

### Timeline

Beginning in software development

↓

SENA education

↓

Health Center Management System

↓

Learning modern technologies

↓

Artificial Intelligence applied to software development

↓

Professional objective

---

### Each Timeline Entry Contains

• Title

• Short Description

• Optional Date

• Optional Icon

---

### Rules

The timeline should communicate evolution.

Never exaggerate experience.

Never simulate years of experience.

The Visual Thread becomes the timeline itself,

reinforcing the idea of continuous learning.

---

# Section 06 — Future

## Purpose

Communicate where the developer is heading.

---

## Primary Question

What is the next step in this professional journey?

---

## Content

• Current Academic Stage

• Current Learning

• Professional Objective

• Future Career Direction

---

## Rules

Future should inspire confidence.

Never promise unrealistic goals.

Education supports the narrative,

but does not become the narrative.

Professional ambition should feel intentional,

not exaggerated.

---

# Section 07 — Contact

## Purpose

Transform interest into conversation.

---

## Primary Question

How can someone contact this developer?

---

## Content

• Email

• LinkedIn

• GitHub

• Resume Download (optional)

• Contact Form

---

## Contact Form

Fields

• Name

• Email

• Message

---

## Implementation

The first public version uses:

mailto:

with a prefilled subject and message.

The architecture must remain prepared for future backend integration.

---

## Rules

The contact section should remove friction.

Communication should feel immediate.

Never display inactive links.

The visitor should immediately understand how to get in touch.

---

# Section 08 — Footer

## Purpose

Provide a natural conclusion to the experience.

---

## Content

• Developer Name

• Copyright

• Current Year

• Quick Navigation

• Social Links

• Back To Top Action

---

## Rules

The Footer should feel like the conclusion of the story.

Never like a separate page.

Keep it visually light.

Avoid unnecessary information.

---

# Content Hierarchy

## Primary

Identity

↓

Projects

↓

Contact

---

## Secondary

About

↓

Skills

↓

Trayectoria

↓

Future

---

## Supporting

Footer

---

# Information Density

Each section should communicate one primary idea.

Never overload a section with multiple objectives.

Every section must have:

A clear title.

A short description.

A primary objective.

A clear visual hierarchy.

Comfortable spacing.

---

# Future Scalability

The architecture supports future expansion without requiring structural changes.

Possible future additions include:

Blog

Testimonials

Open Source

Awards

Talks

Publications

The navigation should only expand when new content provides real value.

---

# Final Principle

Every section must answer one clear question.

If a section cannot answer a meaningful user question,

it should not exist.

The portfolio should feel like one continuous story,

not a collection of independent pages.