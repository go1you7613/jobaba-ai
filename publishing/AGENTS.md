# Publishing Agent Guide

## Module Context

This folder owns static publishing deliverables and related assets. It is not an application source tree.

## Tech Stack & Constraints

- Use static HTML, CSS, and minimal JavaScript only when needed for prototype interaction.
- Do not add frontend frameworks or build tools unless the user explicitly requests them.
- Keep reusable assets under `publishing/assets/`.
- Keep quick prototypes under `publishing/prototypes/`; final static pages belong under `publishing/html/`.

## Implementation Patterns

- Match visual decisions to `docs/02_design/design-system.md`.
- Every page should have a clear source requirement in `docs/01_planning/feature-definition.md` or a user request.
- Prefer semantic HTML and maintainable CSS over generated-heavy markup.
- Keep Korean UI copy consistent with the planning documents.

## Testing Strategy

- Preview static pages with `python3 -m http.server 8080 --directory publishing`, then open `/html/<file>`.
- Check browser rendering at desktop and mobile widths when visual changes are made.
- Run `node --check <file>` for standalone JavaScript files.

## Local Golden Rules

- Do not wire real APIs, authentication, payments, or production analytics.
- Do not invent routes or screens beyond approved planning scope.
- Do not place large binary source references in this folder; use `00_sources/` or root references.
