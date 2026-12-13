---
name: Qutaiba portfolio
description: Dark, single-page portfolio with a warm amber accent.
colors:
  background: "#08090b"
  surface: "#101114"
  surface-2: "#16171a"
  border: "rgba(255, 255, 255, 0.08)"
  border-strong: "rgba(255, 255, 255, 0.16)"
  foreground: "#f5f5f7"
  muted: "#96969f"
  accent: "#d97a3f"
  accent-2: "#f0b26b"
  accent-foreground: "#1c0f04"
  success: "#34d399"
  error: "#f87171"
typography:
  body:
    fontFamily: "Geist, sans-serif"
  label:
    fontFamily: "Geist Mono, monospace"
rounded:
  xl: "12px"
  2xl: "16px"
  full: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
---

# Design System: Qutaiba portfolio

Captured from the code on 2026-12-13 (`src/app/globals.css`, components). It records what exists; it does not
propose changes.

## Overview

Dark only. Near-black ground, quiet surfaces, one warm amber accent. A fixed ambient glow and a faint grain sit
behind the content.

## Colors

Amber (`accent` to `accent-2` gradient) marks the primary action, the rule beside section headings, selection and
`.text-gradient`. Body text is `foreground`, secondary text `muted`. Borders are translucent white.

## Typography

Geist for text, Geist Mono for small labels and the language switcher. Hero `h1`: `text-4xl md:text-6xl
font-semibold tracking-tight text-balance`. Section `h2`: `text-2xl md:text-3xl font-semibold`. Prose stays at
65ch.

## Layout

One column in a `max-w-6xl` container; sections stack in the order hero, projects, about, skills, experience,
contact. Project case pages live under `/work/[slug]`. English and Swedish.

## Elevation & Depth

Depth comes from surface steps and borders. Amber glow is reserved for the primary button (with a top inset line)
and the current item on the experience timeline; the scrolled navigation has a 1px edge.

## Shapes

Pills (`rounded-full`) for buttons, badges and toggles; `rounded-xl` / `rounded-2xl` for cards.

## Components

- `ui/button`: primary (gradient), secondary (bordered), ghost. Lifts 2px on hover, scales to 0.98 on press.
- `ui/badge`, `section-heading`, `project-card`.
- `reveal`: 0.5s fade and 20px rise, once, `cubic-bezier(0.16, 1, 0.3, 1)`; off with reduced motion.

## Do's and Don'ts

- Do keep one accent; add tokens in `globals.css` rather than hex values in components.
- Do respect reduced motion.
- Don't add a light theme variant piecemeal: the site declares `color-scheme: dark`.
