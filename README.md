# JOBABA AI

JOBABA AI 서비스의 기획, 디자인 시스템, 퍼블리싱 산출물을 관리하는 작업 폴더입니다. 현재 범위는 실제 개발 전 단계까지입니다.

## 주요 문서

- 기능정의서: `docs/01_planning/feature-definition.md`
- 개발팀 전달 계획: `docs/01_planning/development-handoff-plan.md`
- 화면정의서: `docs/01_planning/screen-definition.md`
- 디자인 시스템: `docs/02_design/design-system.md`
- 기존 잡아바 UI 통합 기준: `docs/02_design/jobaba-ui-integration.md`
- Figma 화면설계서 작성 가이드: `docs/02_design/figma-screen-spec-guide.md`
- 이력서 작성 AI Description 초안: `docs/02_design/figma-resume-write-description.md`
- 퍼블리싱 체크리스트: `docs/03_publishing/publishing-checklist.md`
- 퍼블리싱 산출물 맵: `docs/03_publishing/publishing-map.md`
- 에이전트 작업 규칙: `AGENTS.md`

## 진행 방향

이 프로젝트는 기존 잡아바 서비스에 AI 기능을 추가하기 위한 고객 제출 및 개발 전달 산출물을 만든다. 개발 구현은 다른 개발팀이 진행하므로, 이 저장소에서는 상세 기획, 기존 화면 변경 정의, Figma 화면설계서 기준, 디자인 통합 기준, 정적 퍼블리싱 파일, QA 체크리스트를 준비한다.

## 기준 자료

- `잡아바_AI서비스_기능정의서_완성.xlsx`
- `2026년 AI 서비스 기능정의 요약보고.pdf`

## 퍼블리싱 미리보기

- 로컬 진입 파일: `index.html`
- 주요 화면: `publishing/html/resume-write-ai.html`
- 로컬 서버 실행 예시: `python3 -m http.server 8080`
- 브라우저 확인: `http://127.0.0.1:8080/`

## GitHub Pages 배포

이 저장소는 정적 퍼블리싱 산출물을 GitHub Pages로 배포할 수 있도록 준비되어 있습니다.

1. GitHub에서 새 저장소를 만들고 이 폴더를 원격 저장소에 연결합니다.
2. 기본 브랜치를 `main`으로 푸시합니다.
3. GitHub 저장소의 `Settings > Pages`에서 Source를 `GitHub Actions`로 설정합니다.
4. `.github/workflows/pages.yml` 워크플로가 실행되면 `index.html`을 통해 이력서 작성 화면으로 이동합니다.
