# JOBABA AI 개발 인계 패키지 (Handoff)

> 2026년 잡아바 AI 서비스 — 기획·디자인·퍼블리싱 산출물 개발 인계 문서입니다.
> 개발 시작 전 **[1. 기획 문서]의 `feature-definition-common.md`** 를 먼저 확인하세요.

- **저장소**: https://github.com/go1you7613/jobaba-ai
- **라이브 미리보기(인덱스)**: https://go1you7613.github.io/jobaba-ai/
- **전체 다운로드(zip)**: [main.zip](https://github.com/go1you7613/jobaba-ai/archive/refs/heads/main.zip)

각 파일은 **[보기]** = GitHub에서 열람, **[다운로드]** = raw 원본 내려받기 입니다.

---

## 1. 기획 문서 — 개발 기준 (필수)

| 문서 | 보기 | 다운로드 |
| --- | --- | --- |
| 공통 정책·기능ID·범위·매칭 기준표 **(먼저 읽기)** | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/01_planning/feature-definition-common.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/01_planning/feature-definition-common.md) |
| FE 화면·인터랙션·상태 정의 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/01_planning/feature-definition-fe.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/01_planning/feature-definition-fe.md) |
| BE 입출력·매핑·인수조건·테스트 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/01_planning/feature-definition-be.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/01_planning/feature-definition-be.md) |
| 화면 정의(S-코드)·진입경로·매핑 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/01_planning/screen-definition.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/01_planning/screen-definition.md) |
| 개발 인계 계획·우선순위 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/01_planning/development-handoff-plan.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/01_planning/development-handoff-plan.md) |
| 보안코딩 가이드(공공기관 기준) | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/SECURITY_CODING_GUIDE.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/SECURITY_CODING_GUIDE.md) |

## 2. 디자인 문서

| 문서 | 보기 | 다운로드 |
| --- | --- | --- |
| 디자인 시스템(토큰·컴포넌트) | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/02_design/design-system.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/02_design/design-system.md) |
| 기존 잡아바 UI 연동 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/02_design/jobaba-ui-integration.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/02_design/jobaba-ui-integration.md) |
| 이력서 작성 Figma 설명 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/02_design/figma-resume-write-description.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/02_design/figma-resume-write-description.md) |
| 화면설계서 작성 가이드 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/02_design/figma-screen-spec-guide.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/02_design/figma-screen-spec-guide.md) |
| 화면 ↔ 퍼블리싱 매핑 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/03_publishing/publishing-map.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/03_publishing/publishing-map.md) |
| 퍼블리싱 QA 체크리스트 | [보기](https://github.com/go1you7613/jobaba-ai/blob/main/docs/03_publishing/publishing-checklist.md) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/docs/03_publishing/publishing-checklist.md) |

## 3. 퍼블리싱 산출물 (HTML/CSS/JS)

### HTML 화면 (미리보기 + 다운로드)

| 화면 (기능ID) | 미리보기 | 다운로드 | 의존 자산 |
| --- | --- | --- | --- |
| 메인 AI 매칭 배너 (JOBAIF-03) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/main-ai-banner.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/main-ai-banner.html) | ai-matching-banner.css/js |
| 마이페이지 AI 매칭 배너 (JOBAIF-03) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/mypage-ai-banner.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/mypage-ai-banner.html) | ai-matching-banner.css/js |
| AI 이력서 작성 워크스페이스 (JOBAIF-01-002) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/resume-write-ai.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/resume-write-ai.html) | resume-write-ai.css/js, resume-write-ai.tailwind.js |
| 이력서 목록 (JOBAIF-07-003) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/resume-list-ai.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/resume-list-ai.html) | ai-service-screens.css/js |
| 이력서 상세·인쇄 (JOBAIF-07-003) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/resume-print-preview.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/resume-print-preview.html) | ai-service-screens.css + resume-write-ai.css, ai-service-screens.js |
| 맞춤공고추천 (JOBAIF-04-007) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/matching-recommend.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/matching-recommend.html) | ai-service-screens.css/js |
| (관리자) 공고 목록 (JOBAIF-05) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/admin-job-list.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/admin-job-list.html) | ai-service-screens.css/js |
| (관리자) 공고 AI 파싱 상태 (JOBAIF-05-001) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/admin-job-ai-parse.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/admin-job-ai-parse.html) | ai-service-screens.css/js |
| (관리자) AI 파싱 결과 조회 (JOBAIF-05-006) | [미리보기](https://go1you7613.github.io/jobaba-ai/publishing/html/admin-job-ai-parse-review.html) | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/html/admin-job-ai-parse-review.html) | ai-service-screens.css/js |

### CSS / JS / 이미지

| 자산 | 다운로드 |
| --- | --- |
| css/ai-matching-banner.css | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/css/ai-matching-banner.css) |
| css/ai-service-screens.css | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/css/ai-service-screens.css) |
| css/resume-write-ai.css | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/css/resume-write-ai.css) |
| js/ai-matching-banner.js | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/js/ai-matching-banner.js) |
| js/ai-service-screens.js | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/js/ai-service-screens.js) |
| js/resume-write-ai.js | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/js/resume-write-ai.js) |
| js/resume-write-ai.tailwind.js | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/js/resume-write-ai.tailwind.js) |
| image/resume-write-mypage-bg.png | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/image/resume-write-mypage-bg.png) |
| image/resume-write-mypage-bg.svg | [다운로드](https://raw.githubusercontent.com/go1you7613/jobaba-ai/main/publishing/image/resume-write-mypage-bg.svg) |

> 퍼블리싱 전체를 한 번에 받으려면 상단 **[전체 다운로드(zip)]** 를 사용하세요. (`publishing/` 폴더 포함)

---

## 4. 원본 참조 자료 (별도 전달)

아래 원본은 내부 기획 자료로, **공개 저장소에는 포함하지 않습니다.** 사내 드라이브/메신저 등으로 별도 전달합니다.

- `잡아바_AI서비스_기능정의서_완성.xlsx`
- `2026년 AI 서비스 기능정의 요약보고.pdf`
- `2026년 AI 서비스 계획안(수정2).pdf`
- `학습1. 이력서_수집항목_데이터셋.pdf`
- `학습2. 회원정보 수집항목_데이터셋.pdf`

---

## 참고 — 인계 대상 아님 (혼선 방지)

- `docs/01_planning/feature-definition.md` — **폐기**(삭제됨). `feature-definition-fe/be/common.md` 3개로 분리됨.
- `docs/01_planning/resume-ai-modal-screen-definition.md` — 폐기된 구 모달 화면 기준. 현재 워크스페이스 방식과 불일치.
- `AGENTS.md`, `CLAUDE.md`, `docs/AGENTS.md` 등 — AI 에이전트 운영 가이드(개발팀 대상 아님).
