# JOBABA AI Agent Guide

## Operational Commands

- `rg --files -uu` — 현재 산출물과 숨김 설정 파일까지 확인한다.
- `find . -maxdepth 3 -type d -print` — 프로젝트 폴더 구조를 빠르게 점검한다.
- `python3 -m http.server 8080 --directory publishing` — 정적 퍼블리싱 결과물이 있을 때 로컬 미리보기를 띄운다. HTML은 `/html/<file>` 경로로 확인한다.
- `node --check <file>` — 퍼블리싱 산출물에 JavaScript가 포함될 때 문법만 검증한다.

No package manager is fixed for this project. Do not create `package.json`, app scaffolds, backend services, databases, or deployment config unless the user explicitly changes the scope.

## Golden Rules

- This project stops at planning, design system, and publishing deliverables. Do not implement production service logic.
- Treat the existing Excel and PDF in the project root as source references until the user approves moving or replacing them.
- Prefer Markdown, static HTML/CSS, image assets, and review notes over framework code.
- Keep changes surgical. Do not refactor folder names or move user-provided source files without explicit approval.
- For ambiguous product requirements, ask before inventing behavior.
- Preserve Korean service terminology unless the user requests localization or renaming.
- Do not introduce secrets, API keys, real user data, analytics snippets, or external service credentials.
- Decisions discussed while preparing Figma 화면설계서, publishing screens, or UI annotations must also be reflected in `docs/01_planning/feature-definition.md` when they affect behavior, policy, data mapping, states, exceptions, or developer handoff. The feature definition document is the shared development handoff source, not just a summary.
- Assume the development team may hand implementation work to Claude Code. Keep `docs/01_planning/feature-definition.md` specific enough for agentic implementation: feature intent, user-triggered events, input sources, output schema, existing endpoints/functions, mapping rules, error states, acceptance criteria, and test scenarios must be explicit when known.

## Project Context

JOBABA AI 서비스의 기획부터 퍼블리싱까지의 산출물을 정리하는 프로젝트다. 실제 앱 개발, 백엔드 구현, 배포 자동화는 현재 범위 밖이다.

Tech Stack: Markdown, static HTML/CSS, design assets, gstack workflow notes.

## Standards & References

- Primary sources:
  - `잡아바_AI서비스_기능정의서_완성.xlsx`
  - `2026년 AI 서비스 기능정의 요약보고.pdf`
- Design system work starts from `docs/02_design/design-system.md`.
- Feature definition work starts from `docs/01_planning/feature-definition.md`.
- Publishing work starts from `docs/03_publishing/publishing-checklist.md`.
- Commit messages should be concise Korean or English summaries of the changed deliverable.
- If project rules and actual files diverge, update the relevant guide or tell the user what should change.

## Context Map

- **[기획 문서 작성](./docs/AGENTS.md)** — 기능정의서, 정책, IA, 화면 요구사항 문서 작업 시.
- **[퍼블리싱 산출물 작성](./publishing/AGENTS.md)** — 정적 HTML/CSS, 프로토타입, 퍼블리싱 에셋 작업 시.
- **[gstack 운영 기록](./.gstack/AGENTS.md)** — 리뷰, 프롬프트, 작업 맥락 저장 시.
