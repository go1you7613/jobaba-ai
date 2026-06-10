# Documentation Agent Guide

## Module Context

This folder owns planning, design system, and publishing documentation. Documents should clarify scope and decisions without becoming implementation code.

## Tech Stack & Constraints

- Use Markdown for editable working documents.
- Reference root source files instead of duplicating long tables from Excel or PDF.
- Keep document names stable once referenced by other files.
- Do not create executable app code in `docs/`.

## Implementation Patterns

- Planning documents belong in `docs/01_planning/`.
- Design rules, tokens, components, and UI patterns belong in `docs/02_design/`.
- Publishing QA, handoff notes, and page-level checklists belong in `docs/03_publishing/`.
- Prefer sections that can be verified: 목적, 범위, 화면, 상태, 예외, 완료 기준.
- When Figma 화면설계서, Description, publishing review, or UI discussion changes behavior or developer-facing policy, update `docs/01_planning/feature-definition.md` in the same work. Treat that file as the development team's shared source of functional truth.
- Write feature definitions so they can be handed to Claude Code by the development team without reinterpretation. For each AI feature, capture the user trigger, available input sources, generated output targets, existing screen/API/function constraints, data mapping rules, exception states, acceptance criteria, and test scenarios when known.

## Testing Strategy

- Verify Markdown links after edits.
- Cross-check feature names against the root Excel/PDF references.
- For design documentation, confirm that tokens and component rules are reflected in publishing files when they exist.

## Local Golden Rules

- Do not silently expand service scope beyond planning and publishing.
- Do not replace source-of-truth content with summaries unless the user asks for a summary deliverable.
- Do not add speculative AI features that are absent from the source references.
- Do not leave behavior decisions only in design notes. Mirror them into the 기능정의서 with the relevant 기능ID.
