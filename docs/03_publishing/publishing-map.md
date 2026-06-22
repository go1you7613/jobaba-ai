# 퍼블리싱 산출물 맵

## 목적

화면정의서의 화면ID와 실제 퍼블리싱 파일을 연결한다. 개발팀은 이 문서를 기준으로 어떤 HTML을 어떤 기능 구현에 참고해야 하는지 확인한다.

Figma 화면설계서에도 동일한 화면ID를 사용한다. 고객 제출용 Figma 프레임, 화면정의서, 퍼블리싱 HTML이 같은 화면ID로 연결되어야 한다.

기준 Figma 파일은 `일자리플랫폼 화면설계서`이며, 템플릿 기준 노드는 `349:108`이다. 상세 템플릿 규칙은 `docs/02_design/figma-screen-spec-guide.md`를 따른다.

## 파일 작성 규칙

- 최종 전달용 HTML은 `publishing/html/`에 둔다.
- 실험 시안은 `publishing/prototypes/`에 둔다.
- 이미지, 아이콘, 공통 CSS 보조 파일은 `publishing/assets/`에 둔다.
- 파일명은 화면 목적을 알 수 있게 영문 소문자와 하이픈을 사용한다.
- 실제 API 호출, 로그인 처리, 운영 데이터 연동은 포함하지 않는다.

## 1차 퍼블리싱 대상

| 화면ID | 화면명 | 관련 기능ID | Figma 프레임 | 퍼블리싱 파일 | 상태 | 비고 |
| --- | --- | --- | --- | --- | --- | --- |
| S-MAIN-LOGIN | 로그인 후 메인 AI 매칭 배너 | JOBAIF-03-004 | 예정 | `publishing/html/main-ai-banner.html` | 검토필요 | 로그인 후 메인에서 점수/상태 요약과 다음 행동 CTA 노출 |
| S-RESUME-WRITE | 이력서 작성 AI 확장 | JOBAIF-01-001, JOBAIF-01-002, JOBAIF-01-003, JOBAIF-02-001, JOBAIF-03-001, JOBAIF-03-002, JOBAIF-03-003, JOBAIF-03-004 | 기존 캡처 `349:251` | `publishing/html/resume-write-ai.html` | 검토필요 | Description 초안: `docs/02_design/figma-resume-write-description.md`; 매칭률 향상 UX 노션 기준 반영 필요; 로컬 미리보기 `/html/resume-write-ai.html` |
| S-RESUME-AI-WORKSPACE | AI 이력서 작성 워크스페이스 | JOBAIF-01-002, JOBAIF-02-001, JOBAIF-02-002 | 예정 | `publishing/html/resume-ai-writer-workspace.html` | 검토필요 | 기존 모달안 대체 검토용 정적 프로토타입 |
| S-RESUME-PARSE | 이력서 AI 파싱 결과 확인 | JOBAIF-02-001~005 | 예정 | `publishing/html/resume-parse-review.html` | 예정 | 업로드/파싱/수정/반영 흐름 |
| S-RESUME-EDIT | 이력서 보기/수정 AI 확장 | JOBAIF-02-003, JOBAIF-03-001, JOBAIF-03-002, JOBAIF-03-003, JOBAIF-03-004 | 예정 | `publishing/html/resume-edit-ai.html` | 예정 | 누락 항목 배너, 원형 게이지, 10개 항목/28점 진행 현황 |
| S-MYPAGE-DASHBOARD | 마이페이지 정보 부족 배너 | JOBAIF-03-004 | 예정 | `publishing/html/mypage-ai-banner.html` | 검토필요 | 기존 대시보드 삽입 예시, 클릭 시 보완 항목 패널 표시 |
| S-MATCHING-RECOMMEND | 맞춤공고추천 | JOBAIF-04-006, JOBAIF-04-007 | 예정 | `publishing/html/matching-recommend.html` | 검토필요 | 공공채용/정책/교육 탭, 추천/이력서 없음/결과 없음/로딩/오류 상태 |
| S-ADMIN-JOB-DETAIL | 관리자 공공일자리 AI 파싱 | JOBAIF-05-001~006 | 예정 | `publishing/html/admin-job-ai-parse.html` | 검토필요 | 공고 첨부파일 업로드, 파싱 진행 상태, AI 파싱 결과 검수/수정 |

## 2차 퍼블리싱 대상

| 화면ID | 화면명 | 관련 기능ID | Figma 프레임 | 퍼블리싱 파일 | 상태 | 비고 |
| --- | --- | --- | --- | --- | --- | --- |
| S-PUBLIC-JOB-LIST | 공공채용 목록 AI 추천 표시 | JOBAIF-07-001 | 예정 | `publishing/html/public-job-list-ai.html` | 예정 | 추천 뱃지/매칭률 |
| S-PUBLIC-JOB-DETAIL | 공공일자리 상세 추천 사유 | JOBAIF-07-002 | 예정 | `publishing/html/public-job-detail-ai.html` | 예정 | 매칭점수/추천사유/부족항목 |
| S-RESUME-LIST | 이력서 목록 AI 매칭 가능률 | JOBAIF-07-003 | 예정 | `publishing/html/resume-list-ai.html` | 검토필요 | 목록 컬럼/뱃지, 입력완료율, 보완 항목, 인쇄 미리보기 |
| S-ADMIN-RECOMMEND | 취업추천서비스 관리 AI 결과 | JOBAIF-08-001 | 예정 | `publishing/html/admin-recommend-ai.html` | 예정 | 관리자 조회 화면 |
| S-ADMIN-STATS | AI 추천 성과 통계 | JOBAIF-08-002 | 예정 | `publishing/html/admin-ai-stats.html` | 예정 | 기존 통계 화면 흡수 |
| S-CITY-MATCHING | 시군 관리자 매칭 현황 | JOBAIF-06-001, JOBAIF-06-002 | 예정 | `publishing/html/city-matching-ai.html` | 예정 | 목록/알림 발송 |
| S-ADMIN-MEMBER | 회원 AI 입력완료율 | JOBAIF-08-003 | 예정 | `publishing/html/admin-member-ai-rate.html` | 예정 | 개인회원관리 컬럼 |
| S-POLICY-META | 정책 추천 메타데이터 | JOBAIF-08-004, JOBAIF-09-001 | 예정 | `publishing/html/policy-meta-ai.html` | 예정 | 정책 등록/상세 |
| S-EDU-META | 교육 추천 메타데이터 | JOBAIF-08-004, JOBAIF-09-002 | 예정 | `publishing/html/education-meta-ai.html` | 예정 | 교육 등록/상세 |
| S-MYPAGE-DASHBOARD | 마이페이지 추천 요약 | JOBAIF-09-003 | 예정 | `publishing/html/mypage-ai-summary.html` | 예정 | 추천 공공채용/정책/교육 카드 |

## 검수 상태 값

- 예정: 아직 파일 없음
- 작성중: HTML/CSS 작성 중
- 검토필요: 화면 검토 또는 사용자 확인 필요
- 수정필요: QA에서 문제 발견
- 완료: 개발팀 전달 가능

## 개발팀 전달 시 주의

- 파일 단위가 실제 라우트 확정을 의미하지 않는다.
- 기존 화면 확장 예시는 개발 저장소의 실제 템플릿 구조에 맞게 분해 적용해야 한다.
- 공통 CSS는 기존 잡아바 CSS에 맞춰 조정해야 한다.
- 퍼블리싱 파일의 샘플 데이터는 운영 데이터가 아니다.
