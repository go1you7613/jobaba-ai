# 기존 이력서 작성 화면 분석

## 목적

`S-RESUME-WRITE / 이력서 작성 AI 확장` 화면설계서를 작성하기 전에, 현재 잡아바 이력서 작성 화면의 구조와 스타일을 분석한다.

AI 기능은 기존 잡아바 서비스에 추가되는 기능이므로 기존 화면을 확인하지 않고 버튼, 카드, 배너, 업로드 영역을 배치하면 안 된다.

## 현재 확인 상태

| 항목 | 상태 | 비고 |
| --- | --- | --- |
| `JOBABA_AI` 내 기존 이력서 화면 원본 | 없음 | 현재 문서/기준자료만 존재 |
| 인접 `JOBABA` 폴더 내 이력서 화면 원본 | 없음 | 랜딩 페이지성 HTML/CSS만 확인됨 |
| Figma 화면설계서 기준 템플릿 | 확인 | 기준 노드 `349:108` |
| Figma 내 현재 이력서 작성 화면 캡처 | 확인 | 기준 노드 `349:251` |
| 운영 화면 로그인 | 확인 | 제공 계정으로 SSO 로그인 성공 확인 |
| 운영 이력서 화면 렌더링 DOM 확인 | 확인 | Playwright 브라우저로 `reg.do` 진입 후 화면 구조/입력 필드/스크립트 확인 |
| 운영 이력서 화면 HTML 직접 확보 | 부분 확인 | curl 단독으로는 SSO callback 재현 실패, 실제 브라우저 렌더링 기준으로 분석 |

## 확인한 기준 자료

- 운영 URL: `https://job.gg.go.kr/mber/myPage/resume/reg.do`
- 로그인 URL: `https://id.jobaba.net/nc/isign/login/gjf`
- Figma 캡처 URL: `https://www.figma.com/design/aPXITKSio0vPBJBmvIKHTd/%EC%9D%BC%EC%9E%90%EB%A6%AC%ED%94%8C%EB%9E%AB%ED%8F%BC-%ED%99%94%EB%A9%B4%EC%84%A4%EA%B3%84%EC%84%9C?node-id=349-251&t=f0EkvBpNJvHzHEqK-11`
- Figma 파일 키: `aPXITKSio0vPBJBmvIKHTd`
- Figma 노드ID: `349:251`

## 현재 이력서 작성 화면 구조

Figma 캡처와 운영 브라우저 렌더링 기준으로 현재 이력서 작성 화면은 사용자 화면이며, 기존 잡아바의 공통 헤더와 중앙 단일 컬럼 폼 구조를 사용한다.

### 공통 헤더

- 상단 바로가기: 잡아바, 러닝센터, 잡아바어플라이
- 우측 유틸: 마이페이지, 로그아웃, 고객센터
- 메인 GNB: 채용정보, 지원정책, 취업지원, 참여소통
- 우측 검색창
- 잡아바 로고와 상단 네비게이션 사이 간격이 넓고, 본문은 중앙 정렬된 폼 폭을 사용한다.

### 본문 상단

- 페이지 제목: `이력서 작성`
- 뒤로가기 형태의 꺾쇠 아이콘이 제목 앞에 배치되어 있다.
- 사용자 안내 문구: `{사용자명}님의 이력서를 작성해 주세요.`
- 이력서 제목 입력:
  - 필수값 표시 `*`
  - placeholder: `예시는 연구하는 10년차 개발자입니다.`
- 작성방법 선택:
  - `이력서 새로 쓰기`
  - `기존이력서 첨부`
  - 선택 버튼은 민트 계열 강조/라인 버튼 조합을 사용한다.
  - 기존 이력서 첨부 시 경력사항 입력 없이 기존 이력서 파일로 대체된다는 안내가 있다.

### 인적사항

- 섹션명: `인적사항`
- 필수 표시가 붙어 있다.
- 표시 항목:
  - 이름/성별
  - 생년월일
  - 이메일
  - 연락처
  - 주소
- 주소 영역:
  - 우측에 `주소검색` 버튼
  - 주소 입력 행이 여러 줄로 구성된다.
- 하단 안내:
  - 휴대폰 번호, 이메일, 주소는 회원정보를 반영한다.
  - 회원정보 수정 링크가 별도로 제공된다.

### 이력 항목 섹션

각 섹션은 굵은 제목과 우측 `편집+` 버튼, 하단 구분선으로 구성된다.

- 경력
  - 필수 표시
  - 경력 선택 select
  - 년/개월 입력
- 최종학력
  - 필수 표시
  - 최종학력 선택 select
- 대외활동
- 교육/자격증/수상내역/어학능력
- 취업우대/병역
- 자기소개서
- 파일첨부

### 희망 근무조건

- 섹션명: `희망 근무조건`
- 직종
  - 필수 표시
  - 점선 테두리 선택 박스
  - `선택(3개 까지)+`
- 근무지역
  - 필수 표시
  - 점선 테두리 선택 박스
  - `선택 +`
- 연봉
  - 필수 표시
  - select: `면접 후 협의`
  - checkbox: `면접 후 협의`
- 고용형태
  - 필수 표시
  - 버튼형 선택지: 정규직, 계약직, 인턴직, 프리랜서/도급/아르바이트, 기타

### 추천 서비스 동의

- 질문: `채용공고 추천 서비스를 받으시겠어요?`
- 설명: 개인정보 조회 및 관리위탁에 동의하면 적합한 채용공고를 추천한다는 내용
- radio 선택:
  - 동의함
  - 동의하지 않음
- 기본 선택은 `동의함`으로 보인다.

### 하단 액션

- 하단 중앙 버튼:
  - `미리보기`
  - `저장`
- 기존 화면의 주요 CTA는 민트 계열 버튼을 사용한다.

## 기존 UI 스타일 요약

| 요소 | 현재 스타일 |
| --- | --- |
| 주요 색상 | 민트/청록 계열 강조색 |
| 버튼 | 채움 버튼과 라인 버튼 혼용 |
| 필수값 | 빨간 `*` |
| 폼 폭 | 중앙 단일 컬럼, 넓은 여백 |
| 섹션 구분 | 제목 + 우측 `편집+` + 하단 라인 |
| 선택 박스 | 점선 민트 테두리 또는 기본 select |
| 안내 문구 | 작은 회색 텍스트, 일부 링크만 민트색 |
| 저장 버튼 | 하단 중앙 민트 채움 버튼 |

## 기존 화면에서 주의할 점

- 화면은 이미 길이가 길어 추가 카드/배너를 과하게 넣으면 본문 스크롤 부담이 커진다.
- `작성방법 선택` 영역은 화면 상단에 있어 AI 이력서 작성 진입점과 가장 자연스럽게 연결된다.
- `인적사항`은 회원정보 반영 안내가 이미 있으므로, 회원정보 자동 연동 안내를 중복으로 크게 추가하지 않는 것이 좋다.
- `경력`, `최종학력`, `직종`, `근무지역`, `고용형태`는 매칭 점수와 직접 연결되는 핵심 필드다.
- 하단 저장 버튼 주변은 기존 주요 완료 동작 영역이므로 AI CTA를 추가할 때 저장 동작과 혼동되지 않아야 한다.

## 운영 DOM/스크립트 확인 결과

운영 화면은 단순 HTML form submit 구조가 아니다. 화면 진입 시 `/mber/myPage/resume/regAjax.do`를 호출하고, 응답 데이터를 `tempSaveData` 전역 객체에 적재한 뒤 화면을 그린다.

### 주요 CSS/JS

- 주요 CSS:
  - `/resource/css/new/import.css`
  - `/resource/main2025/css/style_member.css`
  - `/resource/css/app.min.css`
  - `/resource/upload/css/dext5upload.popup.min.css`
- 주요 JS:
  - `/resource/js/jquery-2.2.4.js`
  - `/resource/js/common.js`
  - `/resource/upload/js/upload.common.js`
  - `/resource/upload/js/dext5upload.js`
  - 화면 내부 인라인 스크립트

### 주요 엔드포인트

- 초기 데이터 조회: `/mber/myPage/resume/regAjax.do`
- 저장: `/mber/myPage/resume/resumeSave.do`
- 목록 이동: `/mber/myPage/resume/list.do`
- 미리보기: `/mber/myPage/resume/preview.do`
- 파일 목록: `/file/getFileList.do`

### 저장 구조

`resumeInfo` form 자체에는 `resumeSeq` hidden 값만 있고, 실제 저장 데이터는 `resumeSave()` 함수에서 DOM 값과 `tempSaveData` 값을 조합해 POST한다.

저장 payload의 주요 항목:

- 기본정보: `resumeTitle`, `resumeType`, `nm`, `brtd`, `sexdstCd`, `emailAdd`, `telno`, `zip`, `rdnmad`, `rdnmadDtl`, `legalCd`
- 경력 요약: `newbieYn`, `careerYear`, `careerMonth`
- 희망조건: `empTpCd`, `hopeAnslrySelect`, `anslryCsltYn`, `hopeJobCd`, `hopeAreaCd`
- 상세 JSON:
  - `acdmcrJsonData`
  - `actJsonData`
  - `careerJsonData`
  - `eduJsonData`
  - `certJsonData`
  - `awdJsonData`
  - `langJsonData`
  - `intrcnJsonData`
- 파일:
  - `UPLOAD176_create`
  - `UPLOAD176_delete`
- 추천 서비스 동의: `applyYn`

### 전역 데이터 구조

브라우저 렌더링 후 `tempSaveData`는 전역 접근 가능하며 아래 구조를 가진다.

```text
tempSaveData
- resumeData
- acdmcr
- act
- career
- intrcn
- etc
- edu
- cert
- awd
- lang
- hopeJobArr
- tempHopeJobArr
- hopeAreaArr
- srvcHopeJobLcd
- srvcHopeJobMcd
```

### 동적 입력 구조

상세 섹션은 `편집+` 버튼으로 전체 화면형 jQuery UI dialog를 열고, dialog 내부 입력값을 검증한 뒤 `tempSaveData` 배열에 반영한다.

| 섹션 | dialog ID | 데이터 배열/객체 | 주요 필드 |
| --- | --- | --- | --- |
| 경력 | `dialogCareer` | `tempSaveData.career` | `entNm`, `entBgnDt`, `entEndDt`, `entWrkYn`, `entDeptNm`, `entRankNm`, `entAnslry`, `entTask`, `entOpnpYn` |
| 최종학력 | `dialogAcdmcr` | `tempSaveData.acdmcr` | `acdmcrCd`, `grdtCd`, `schlNm`, `schlEndDt`, `major` |
| 대외활동 | `dialogAct` | `tempSaveData.act` | `actCd`, `actNm`, `actBgnDt`, `actEndDt`, `actCnts` |
| 교육/자격/수상/어학 | `dialogEtc` | `tempSaveData.etc` 후 `edu/cert/awd/lang` 분리 | `eduNm`, `certNm`, `awdNm`, `langNm` 등 |
| 취업우대/병역 | `dialogEtc2` | `tempSaveData.resumeData` 확장 | `epmtPfCd`, `mltTypeCd`, `mltCd`, `mltBgnDt`, `mltEndDt`, `mltRankCd` |
| 자기소개서 | `dialogIntrcn` | `tempSaveData.intrcn` | `intrcnNm`, `intrcnCnts` |
| 희망직종 | `dialogHopeJob` | `tempSaveData.hopeJobArr` | `hopeJobCd`, `hopeJobNm` |
| 희망근무지역 | `dialogHopeArea` | `tempSaveData.hopeAreaArr` | `hopeAreaCd`, `hopeAreaNm` |
| 파일첨부 | `dialogFiles` | DEXT5 uploader | `UPLOAD176` |

### AI 파싱 데이터 삽입 리스크

- AI 파싱 결과를 단순히 input DOM에만 채우면 저장 payload에 누락될 수 있다.
- 경력, 학력, 활동, 자격, 자기소개서, 희망직종, 희망지역은 `tempSaveData` 배열/객체까지 함께 갱신해야 한다.
- 메인 화면에 값이 보이려면 각 섹션의 `preDraw...OnMain()` 또는 `draw...OnMain()` 계열 함수를 호출해야 한다.
- 저장 전 검증은 dialog 내부 selector를 기준으로 수행된다. 따라서 AI 데이터 반영 방식은 "화면 필드 자동입력"보다 "파싱 결과를 `tempSaveData` 스키마로 변환 후 화면 재렌더링"이 더 안전하다.
- 파일첨부 영역은 `DEXT5UPLOAD` 기반이며, 브라우저 분석 중 `UPLOAD176` 초기화 오류 alert가 발생했다. 파일첨부는 사용자가 수동으로 직접 수행하는 것으로 정의하며, AI는 자동 첨부가 아니라 사용자가 첨부한 파일의 파싱 결과를 제안/반영하는 역할로 제한한다.

## 추가 확보 필요 자료

운영 렌더링 DOM으로 기본 분석은 가능하지만, 최종 퍼블리싱/개발 전달 전 아래 자료가 추가로 있으면 정확도가 올라간다.

- 기존 퍼블리싱 HTML/CSS 파일
- 개발 저장소의 JSP/HTML/template 파일
- 저장/편집/주소검색/선택 팝업을 실제 저장 없이 시나리오별로 확인한 결과

## 최소 분석 대상

기존 화면 자료를 확보하면 아래 항목을 먼저 분석한다.

| 분석 항목 | 확인 내용 | AI 기능 배치 영향 |
| --- | --- | --- |
| 화면 경로/IA | 마이페이지 > 취업활동 > 이력서관리 > 이력서 작성 경로가 실제와 일치하는지 | Tag, 화면경로 확정 |
| 상단 타이틀/버튼 영역 | 저장, 취소, 목록, 임시저장 등 기존 버튼 위치 | AI 생성 버튼 위치 결정 |
| 이력서 기본정보 영역 | 이름, 연락처, 희망직종, 근무지역 등 필드 구조 | 회원정보 자동 연동 표시 위치 결정 |
| 섹션 구성 | 학력, 경력, 자격증, 자기소개 등 입력 섹션 순서 | 매칭률 진행 리스트 항목 연결 |
| 파일 첨부 방식 | 기존 첨부 UI 존재 여부 | 이력서 파일 업로드 UI 재사용 여부 결정 |
| 저장 완료 흐름 | 저장 후 현재 화면 유지/목록 이동/상세 이동 여부 | 매칭 미리보기 노출 방식 결정 |
| 안내/오류 스타일 | 기존 alert, tooltip, validation 문구 스타일 | AI 오류/누락 안내 스타일 결정 |
| 반응형 구조 | 모바일에서 섹션/버튼이 어떻게 배치되는지 | 하단 CTA 적용 가능 여부 결정 |

## AI 추가 후보 영역

| 후보 | 추가 기능 | 관련 기능ID | 확인 필요 |
| --- | --- | --- | --- |
| 작성방법 선택 영역 | `AI로 이력서 작성하기` 버튼 또는 보조 CTA | JOBAIF-01-002 | 기존 `이력서 새로 쓰기`, `기존이력서 첨부`와 병렬 배치 가능 여부 |
| 작성방법 선택 영역 하단 | 수동 파일첨부 및 AI 파싱 진입 안내 | JOBAIF-02-001 | `기존이력서 첨부`와 기능 중복 정리 필요, 파일첨부는 사용자 직접 액션으로 유지 |
| 이력서 제목 하단 또는 작성방법 하단 | 회원정보 자동 반영 안내를 짧은 텍스트로 표시 | JOBAIF-01-001 | 기존 인적사항 회원정보 안내와 중복 최소화 |
| 희망 근무조건 상단 | 매칭률 요약 카드 또는 얇은 요약 바 | JOBAIF-03-001 | 화면 스크롤 부담을 줄이기 위해 카드보다 접힘/요약형 우선 검토 |
| 각 필수 섹션 우측 | 매칭 입력 상태 배지 | JOBAIF-03-002 | 기존 `편집+` 버튼과 충돌하지 않게 배치 |
| 희망 근무조건 하단 | `한 번에 입력하기` CTA | JOBAIF-03-003 | 기존 저장 버튼과 다른 보조 CTA로 표현 |
| 저장 완료 후 | 매칭 미리보기 모달 또는 저장 완료 후 인라인 영역 | JOBAIF-01-003 | 현재 저장 후 이동 정책 확인 필요 |

## S-RESUME-WRITE 설계 방향

- AI 기능의 첫 진입점은 `작성방법 선택` 영역에 배치하는 것이 가장 자연스럽다.
- 기존 두 버튼 구조를 유지하면서 세 번째 선택지로 AI 작성 기능을 넣거나, 기존 버튼 하단에 수동 파일첨부 기반 AI 파싱 보조 CTA를 배치한다.
- 매칭률 향상 UX는 화면 상단에 큰 카드로 넣기보다, 필수 입력 흐름과 연결되는 요약/배지/진행 안내로 작게 시작한다.
- 회원정보 자동 연동은 이미 인적사항 안내가 있으므로 별도 큰 배너보다 자동 반영된 필드 옆 안내 또는 툴팁이 적합하다.
- 파일첨부는 기존 `기존이력서 첨부` 버튼과 역할이 겹치므로, 명칭과 기능 차이를 분리해야 한다. 단, 첨부 행위는 AI 자동 처리 대상이 아니라 사용자 수동 액션으로 정의한다.
- 하단 `미리보기`, `저장` 버튼은 유지하고, AI 기능은 저장 전 보조 기능으로 배치한다.

## 분석 완료 기준

- 기존 화면 캡처 또는 원본 파일 경로가 기록되어 있다.
- AI 기능을 추가할 정확한 위치가 화면 영역 단위로 정리되어 있다.
- 기존 UI 재사용 가능 컴포넌트와 신규 제작 필요 컴포넌트가 구분되어 있다.
- Figma Description에 쓸 디자인/퍼블리싱 요청과 기능 개발 요청이 기존 화면 기준으로 작성되어 있다.
- 번호 배지를 배치할 실제 UI 위치가 정해져 있다.

## 현재 결론

Figma 캡처와 운영 브라우저 렌더링 기준으로 `S-RESUME-WRITE`의 기본 구조 분석은 완료했다. AI 이력서 작성/파싱 기능은 기존 화면 input에 값을 넣는 방식만으로는 부족하며, 개발 요구사항에는 `tempSaveData` 스키마 변환과 메인 화면 재렌더링 처리를 명시해야 한다.

다음 단계에서는 이 분석을 바탕으로 Figma 화면설계서의 Tag, Description, 번호 배지 매핑을 보강하고, AI 파싱 결과 반영 방식을 "DOM 자동입력"이 아니라 "파싱 결과 검토 후 기존 저장 스키마에 매핑"으로 정의한다.
