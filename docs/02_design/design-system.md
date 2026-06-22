# JOBABA AI 디자인 시스템

## 문서 목적

퍼블리싱 단계에서 일관된 화면을 만들기 위한 색상, 타이포그래피, 컴포넌트, 상태 표현 기준을 정의한다.

## 디자인 원칙

- 공공/취업지원 서비스에 맞는 신뢰감과 명확성을 우선한다.
- 사용자가 AI 기능의 입력, 결과, 상태를 빠르게 이해할 수 있어야 한다.
- 장식보다 정보 구조, 접근성, 반응형 안정성을 우선한다.
- 실제 개발 컴포넌트 설계가 아니라 퍼블리싱 기준을 정의한다.
- 신규 스타일을 만들기보다 기존 잡아바 화면의 시각 체계를 우선한다.
- 기존 화면에 AI 기능을 추가할 때는 버튼, 배너, 카드, 뱃지, 모달 단위로 작게 붙인다.
- `resume-write-ai.html` 이후의 AI 이력서 프로토타입은 Tailwind CSS 유틸리티 기반으로 작성하고, 연두/그린 계열 AI 강조색과 소프트 카드 스타일을 결합한 클린 카드 UI를 유지한다.
- 화면설계서 캡처용 프로토타입은 `1280px` 최대 폭과 `1280x760` 캡처 뷰포트를 기준으로 상하 스크롤이 생기지 않도록 정보 밀도와 카드 높이를 조정한다.

## 기존 서비스 통합 기준

상세 기준은 `jobaba-ui-integration.md`를 따른다.

- 기존 잡아바의 헤더, 메뉴, 콘텐츠 폭, 폼, 버튼, 테이블 스타일을 우선한다.
- AI 기능은 필요한 곳에서만 강조하고, 별도 브랜드처럼 표현하지 않는다.
- 사용자 화면과 관리자 화면의 밀도 차이를 유지한다.
- 퍼블리싱 전에 기존 화면 캡처 또는 원본 CSS를 확보해 이 문서의 토큰을 보정한다.

## 토큰 초안

### Color

- Page Background: `#fdf4f0`
  - AI 이력서 프로토타입의 전체 배경색이다. 화면 캡처 시 흰색 카드와 구분되는 따뜻한 배경으로 사용한다.
- Primary / JOBABA Green:
  - `jobaba-50`: `#f6ffed`
  - `jobaba-100`: `#d9f7be`
  - `jobaba-500`: `#52c41a`
  - `jobaba-600`: `#389e0d`
  - `jobaba-700`: `#237804`
- AI Accent / Geek Green:
  - `geek-50`: `#f6ffed`
  - `geek-100`: `#d9f7be`
  - `geek-200`: `#b7eb8f`
  - `geek-500`: `#52c41a`
  - `geek-600`: `#389e0d`
  - `geek-700`: `#237804`
- Illustration Yellow: `#ffd666`
  - AI 일러스트의 보조 원형/강조 오브젝트에 사용한다.
- Illustration Pale Green: `#95de64`, `#b7eb8f`, `#f6ffed`
  - 배경 레이어, 문서 카드, 로봇/AI 오브젝트의 중간 톤에 사용한다.
- Text:
  - Strong: Tailwind `slate-950` 또는 `slate-900`
  - Body: `slate-600`
  - Muted: `slate-500`
  - Weak/Prototype Label: `slate-400`
- Border:
  - Default Border: `#e2e8f0` (Tailwind `slate-200`)
  - Emphasis Border: `#cbd5e1` (Tailwind `slate-300`)
  - Focus/Primary Border: `#52c41a`
- Surface:
  - Main Surface: `#ffffff`
  - Pale Green Surface: `#fafff5`
  - Warning Surface: Tailwind `amber-50`
  - Success Surface: Tailwind `green-50`
- Error: Tailwind `red-500`
- Success: Tailwind `green-800` text on `green-50`
- Warning: Tailwind `amber-900` text on `amber-50`

### Shadow / Border

- Card Shadow: `0 1px 4px rgba(0,0,0,0.08)`
- Small Card Shadow: `0 1px 2px rgba(0,0,0,0.06)`
- Large Modal Shadow: `0 4px 24px rgba(0,0,0,0.12)`
- Default Border: `1px solid #e2e8f0`
- Emphasis Border: `1px solid #cbd5e1`
- Modal Border: `1px solid #e2e8f0`
- Focus Ring: `0 0 0 2px rgba(82,196,26,0.15)`
- Hover State: shadow deepens slightly, translate 없음
- Active State: shadow 감소, translate 없음

### Typography

- Base Font: `"Pretendard", "Noto Sans KR", "Apple SD Gothic Neo", Arial, sans-serif`
- Letter Spacing: `0`
- Korean Line Break: 제목/긴 문구에는 `word-break: keep-all; overflow-wrap: break-word;`를 적용한다.
- Page Heading: `26px`, `font-extrabold`, tight line-height
- Modal Heading: `20px~24px`, `font-extrabold`
- Section/Card Heading: `16px~20px`, `font-extrabold`
- Body: `14px`, line-height `1.5~1.7`, `slate-600`
- Caption/Meta: `12px`, `font-semibold`, `slate-500`
- Button: `14px`, `font-bold` 또는 `font-extrabold`

### Spacing

- Page Margin: 캡처형 프로토타입 기준 `20px` 좌우, `12px` 상하
- Main Container: `max-width: 1280px`, 가운데 정렬
- Main Card Padding: 데스크톱 `20px`, 모바일 `16px`
- Section Gap: `16px`
- Compact Capture Gap: `8px~12px`
- Form Gap: `12px~16px`
- Modal Padding: 외부 overlay `12px~24px`, 내부 영역 `12px~20px`
- Capture Viewport: 화면설계서 삽입용 기본 검수 뷰포트는 `1280x760`

## Component Checklist

- Header:
  - 실제 사용자용 헤더와 프로토타입 컨트롤을 분리한다.
  - 프로토타입 컨트롤은 화면설계서 검토용이므로 상단 별도 바에 배치하고, 실제 사용자 플로우 카드 안에는 넣지 않는다.
- Navigation:
  - 워크스페이스 좌측 단계 패널은 숫자 원형 + 단계명 + 상태 텍스트로 구성한다.
  - 활성 단계는 연두/그린 배경과 강조 테두리를 사용한다.
- Search/Input:
  - `.illust-input` 패턴을 사용한다.
  - `1px solid #cbd5e1` 테두리, 그림자 없음, `10px` radius.
  - focus 시 테두리를 `#52c41a`로, focus ring `0 0 0 2px rgba(82,196,26,0.15)`을 적용한다.
- Button:
  - 기본 버튼은 둥근 pill 또는 rounded button을 사용한다.
  - Primary는 `#52c41a` 또는 `#389e0d` 배경에 흰색 텍스트, `1px solid #d1d5db` 테두리, 소프트 쉐도우를 사용한다.
  - Outline은 흰색 배경, 그린 텍스트, `1px solid #cbd5e1` 테두리를 사용한다.
  - hover 시 쉐도우가 살짝 강조되며 translate 효과는 사용하지 않는다.
  - `.proto-btn`은 프로토타입 컨트롤 전용으로 일반 버튼 그림자 규칙에서 제외한다.
- Card/List Item:
  - `.illust-card`: 흰색 배경, `1px solid #e2e8f0`, `16px` radius, `0 1px 4px rgba(0,0,0,0.08)`.
  - `.illust-card-sm`: 흰색 또는 `#fafff5` 배경, `12px` radius, `0 1px 2px rgba(0,0,0,0.06)`.
  - 캡처용 목록은 세로 리스트보다 3열/5열 카드 요약을 우선해 상하 스크롤을 줄인다.
- Tab:
  - 좌측 단계 탭은 최소 높이 `46px`, grid `28px 1fr auto` 구조.
  - 활성 탭은 pale green 배경과 그린 텍스트를 사용한다.
- Modal:
  - `.illust-modal`: `1px solid #e2e8f0`, `0 4px 24px rgba(0,0,0,0.12)`, `16px` radius.
  - 폭은 `max-width: 1280px`.
  - 워크스페이스 모달은 overlay 안에서 `height: 100%`, `min-height: 0`, `max-height: calc(100vh - prototype-control-height)` 체인을 유지한다.
  - 내부 body, 좌측 단계 패널, 우측 작성 영역, 전환형 하위 화면은 공통으로 `height: 100%`와 `min-height: 0`을 적용해 특정 화면만 높이가 끊기지 않게 한다.
  - 내부 body는 기본적으로 `overflow: hidden`을 사용하고, 콘텐츠가 길어질 수 있는 실제 작업 영역에만 개별 스크롤을 둔다.
- Alert/Toast:
  - Success: `green-50` 배경, `green-200` border, `green-800` text.
  - Warning: `amber-50` 배경, `amber-200` border, `amber-900` text.
- Loading State:
  - 현재 프로토타입에는 미정. 추후 AI 생성/파싱 로딩 화면 추가 시 같은 카드/버튼 외곽선 규칙을 따른다.
- Empty State:
  - 일러스트 카드와 짧은 안내문, 단일 primary CTA를 조합한다.
- AI Response Area:
  - 큰 흰색 카드 + pale green 배경 패널로 AI가 가져온 값/추천값을 구분한다.
- AI Badge:
  - `JOBABA AI` 뱃지는 pale green 배경, green text, pill 형태를 사용한다.
- Matching Score:
  - 현재 AI 이력서 프로토타입에는 미적용. 추후 매칭률 카드 추가 시 `.illust-card`와 원형 게이지를 결합한다.
- Missing Field Banner:
  - 부족 정보/희망직무 없음 상태는 warning 패널로 표시한다.
- File Upload:
  - 문서 업로드 선택지는 카드형 CTA로 표현한다.
  - 파일첨부는 사용자가 직접 수행한다는 문구를 유지한다.
- Job Selector:
  - 희망직무/직종 선택 화면은 별도 민트 계열 UI를 만들지 않고 AI 이력서 프로토타입 공통 테마를 따른다.
  - 검색 입력은 `.illust-input` 패턴을 사용한다.
  - 대분류, 중분류, 소분류 영역은 `.illust-card-sm` 기반의 pale green 카드로 구분한다.
  - 직종 선택 버튼은 흰색 배경, `1px solid #e2e8f0` 테두리, 소프트 쉐도우를 사용한다.
  - 선택/활성 상태는 `#52c41a` 배경과 흰색 텍스트를 사용한다.
  - 선택된 직종 chip은 `#389e0d` 배경, `1px solid #e2e8f0` 테두리, pill 형태를 사용하며 최대 3개 선택 정책을 화면에 유지한다.
- Admin Review Section:
  - 관리자 검수 화면에도 동일한 카드/외곽선 규칙을 사용할 수 있으나, 테이블 밀도가 필요한 경우 그림자를 줄이고 외곽선만 유지한다.

## AI 이력서 프로토타입 스타일 기준

### 기준 파일

- `../../publishing/html/resume-write-ai.html`

### 적용 범위

- 이 기준은 AI 이력서 작성 화면, AI 이력서 작성 모달 워크스페이스, 이후 AI 이력서 관련 화면설계서 캡처용 프로토타입에 우선 적용한다.
- 기존 잡아바 운영 화면과 직접 합성할 때는 기존 화면의 헤더/폼 구조를 유지하되, AI 기능 영역에만 이 스타일을 제한 적용한다.

### 레이아웃

- 최대 폭은 `1280px`로 통일한다.
- 화면설계서 캡처 기본 뷰포트는 `1280x760`으로 검수한다.
- 캡처용 화면은 상하 스크롤 없이 주요 CTA까지 보여야 한다.
- 화면 높이가 부족하면 세로 리스트를 카드 그리드로 전환한다.
  - 예: 이력서 섹션 요약은 5열 카드
  - 예: 기존 이력서 목록은 3열 카드

### Tailwind 사용 기준

- 현재 프로토타입은 Tailwind CDN을 사용한다.
- 별도 Ant Design CDN은 사용하지 않는다.
- Ant Design의 Illustration Style은 라이브러리 컴포넌트가 아니라 일러스트 구성/색상/레이어링 참고 기준으로만 사용한다.

### Illustration Style

- 일러스트는 3개 레이어를 유지한다.
  - Background: pale green/yellow radial gradient
  - Middle: 문서 카드, 흰색 형태, 보조 원형
  - Foreground: AI 로봇/버튼/문서 라인
- 중심 색상은 `#52c41a`, 보조 색상은 `#95de64`, `#b7eb8f`, `#ffd666`.
- 일러스트 박스는 둥근 모서리 `24px`, 밝은 gradient 배경, 충분한 내부 여백을 사용한다.

### Card Style Treatment

- 모든 주요 카드/버튼/입력/모달은 `1px solid #e2e8f0` 테두리와 소프트 쉐도우를 사용한다.
- 외곽선은 레이아웃 구분 용도에 한정하며, 시각적 무게감보다 콘텐츠 가독성을 우선한다.
- 프로토타입 컨트롤(`.proto-btn`)에는 이 규칙을 적용하지 않는다.

## Accessibility Checklist

- 텍스트 대비 기준:
  - 본문은 `slate-600` 이상, 주요 제목은 `slate-900/950`을 사용한다.
  - Green primary 버튼은 흰색 텍스트와 함께 사용한다.
- 키보드 이동:
  - 모달 버튼, 단계 탭, 선택 카드 CTA는 모두 button 요소를 사용한다.
- 포커스 스타일:
  - 입력 필드는 focus 시 green border/shadow로 상태를 명확히 표시한다.
  - 버튼 focus 스타일은 추후 구현 저장소에서 브라우저 기본 focus ring을 제거하지 않는 방향을 권장한다.
- 오류 메시지:
  - 오류/부족/미정 상태는 warning 패널로 표시하고, 다음 행동 버튼을 함께 제공한다.
- 모바일 터치 영역:
  - 주요 버튼 높이는 `40px` 이상을 유지한다.
  - 캡처용 데스크톱 화면은 `1280x760`을 우선하지만, 모바일 확인 시 제목은 `word-break: keep-all`을 적용해 어색한 글자 단위 줄바꿈을 방지한다.

## 퍼블리싱 반영 기준

- 최종 HTML/CSS는 이 문서의 토큰과 컴포넌트 명칭을 따른다.
- 문서에 없는 컴포넌트가 필요하면 먼저 이 문서를 갱신한다.
- 기존 잡아바 CSS가 확보되면 색상/간격/버튼 기준을 기존 값으로 갱신한다.
