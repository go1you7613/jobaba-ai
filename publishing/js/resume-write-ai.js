const overlay = document.querySelector("#workspaceOverlay");
const scenarioView = document.querySelector("#scenarioView");
const workspaceView = document.querySelector("#workspaceView");
const modalFooter = document.querySelector("#modalFooter");
const resumeStepView = document.querySelector("#resumeStepView");
const jobSelectView = document.querySelector("#jobSelectView");
const areaSelectView = document.querySelector("#areaSelectView");
const panelScrollArea = document.querySelector("#panelScrollArea");
const helloTitle = document.querySelector("#helloTitle");
const helloCopy = document.querySelector("#helloCopy");
const firstUserChoices = document.querySelector("#firstUserChoices");
const existingUserChoices = document.querySelector("#existingUserChoices");
const jobHasState = document.querySelector("#jobHasState");
const jobNoneState = document.querySelector("#jobNoneState");
const guideTitle = document.querySelector("#workspaceGuideTitle");
const guideCopy = document.querySelector("#workspaceGuideCopy");
const savedJobName = document.querySelector("#savedJobName");
const resumeUploadInput = document.querySelector("#resumeUploadInput");
const uploadCompleteNotice = document.querySelector("#uploadCompleteNotice");
const uploadedFileName = document.querySelector("#uploadedFileName");
const uploadLoadingModal = document.querySelector("#uploadLoadingModal");
const resumeTitleInput = document.querySelector("#resumeTitle");
const workspaceResumeTitle = document.querySelector("#workspaceResumeTitle");
const jobLargeList = document.querySelector("#jobLargeList");
const jobMiddleList = document.querySelector("#jobMiddleList");
const jobSmallList = document.querySelector("#jobSmallList");
const selectedJobList = document.querySelector("#selectedJobList");
const hopeSelectedJobList = document.querySelector("#hopeSelectedJobList");
const areaSmallList = document.querySelector("#areaSmallList");
const selectedAreaList = document.querySelector("#selectedAreaList");
const hopeSelectedAreaList = document.querySelector("#hopeSelectedAreaList");
const jobKeyword = document.querySelector("#jobKeyword");
const panelCompleteArea = document.querySelector("#panelCompleteArea");
const nextTabButton = document.querySelector("#nextTab");
const completeStepButton = document.querySelector("#completeStep");
const schoolEntryList = document.querySelector("#schoolEntryList");
const addSchoolEntryButton = document.querySelector("#addSchoolEntry");
const careerEntryList = document.querySelector("#careerEntryList");
const addCareerEntryButton = document.querySelector("#addCareerEntry");
const resetCareerEntriesButton = document.querySelector("#resetCareerEntries");
const careerTotalPeriod = document.querySelector("#careerTotalPeriod");
const activityEntryList = document.querySelector("#activityEntryList");
const addActivityEntryButton = document.querySelector("#addActivityEntry");
const credentialPanel = document.querySelector("#panel-credential");
const preferencePanel = document.querySelector("#panel-preference");
const reviewPanel = document.querySelector("#panel-review");
const selectedPreferenceItems = document.querySelector("#selectedPreferenceItems");
const introAttachmentInput = document.querySelector("#introAttachmentInput");
const introAttachmentName = document.querySelector("#introAttachmentName");
const saveErrorBanner = document.querySelector("#saveErrorBanner");
const memberSyncModal = document.querySelector("#memberSyncModal");
const parsingResultView = document.querySelector("#parsingResultView");
const tabs = Array.from(document.querySelectorAll(".tab"));
const panels = Array.from(document.querySelectorAll(".content-panel"));
const initialTabStatuses = ["부분작성", "작성완료", "부분작성", "미작성", "미작성", "미작성", "부분작성", "작성완료", "대기"];
const tabGuides = [
  null,
  {
    title: "학력 정보를 확인하고 작성해 주세요.",
    copy: "학교명, 전공, 졸업상태, 졸업일자는 사용자가 제공한 사실 정보만 반영합니다."
  },
  {
    title: "경력과 수행 업무를 정리해 볼게요.",
    copy: "회사명과 근무기간은 직접 확인하고, 담당업무와 성과 문구는 입력한 경험을 바탕으로 다듬습니다."
  },
  {
    title: "대외활동 정보를 작성해 주세요.",
    copy: "활동구분, 대외활동명, 시작년월, 종료년월, 상세 내용은 확인된 정보만 이력서 항목에 반영합니다."
  },
  {
    title: "교육/자격증/수상/어학능력을 작성해 주세요.",
    copy: "잡아바 저장 구조에 맞춰 교육, 자격증, 수상, 어학능력 항목을 분리해 반영합니다."
  },
  {
    title: "취업우대와 병역 정보를 확인해 주세요.",
    copy: "취업우대와 병역 정보는 사용자가 선택하거나 입력한 사실 정보만 반영합니다."
  },
  {
    title: "자기소개서 초안을 함께 만들어 볼게요.",
    copy: "희망직종, 주요 경험, 강점, 작성 톤을 기준으로 자기소개서 문장을 작성하고 수정할 수 있습니다."
  },
  {
    title: "희망 근무조건을 마지막으로 확인해 주세요.",
    copy: "희망직종, 근무지역, 고용형태, 희망연봉처럼 저장 구조에 들어갈 선택값을 확정합니다."
  },
  {
    title: "최종 반영 전에 작성 내용을 확인해 주세요.",
    copy: "확정한 항목만 기존 이력서 작성 화면에 반영합니다. 반영 후 최종 저장은 기존 화면에서 진행합니다."
  }
];
const jobCatalog = [
  {
    id: "business",
    name: "경영 · 사무 · 금융 · 보험직",
    middle: [
      { id: "accounting", name: "회계 · 경리 사무원", small: ["회계 사무원(회계 · 세무 사무소)", "경리 사무원", "재무 사무원"] },
      { id: "office", name: "총무 · 일반 사무원", small: ["총무 사무원", "일반 사무원", "문서 관리 사무원"] }
    ]
  },
  {
    id: "engineering",
    name: "연구직 및 공학 기술직",
    middle: [
      { id: "computer", name: "컴퓨터하드웨어 · 통신공학기술자", small: ["컴퓨터하드웨어 기술자 및 연구원", "통신기기·장비 개발자 및 연구원", "통신기술 개발자 및 통신망 운영 기술자", "통신공사 감리 기술자"] },
      { id: "software", name: "소프트웨어 개발자", small: ["시스템 소프트웨어 개발자", "응용 소프트웨어 개발자", "데이터베이스 운영 · 관리자"] },
      { id: "network", name: "데이터 · 네트워크 및 시스템 운영 전문가", small: ["네트워크 관리자", "정보시스템 운영자", "정보보안 전문가"] }
    ]
  },
  {
    id: "education",
    name: "교육 · 법률 · 사회복지 · 경찰 · 소방직 및 군인",
    middle: [
      { id: "welfare", name: "사회복지 관련 종사자", small: ["사회복지사", "청소년지도사", "직업상담사"] },
      { id: "education", name: "교육 전문가", small: ["교육 행정 사무원", "교육 프로그램 운영자", "평생교육사"] }
    ]
  },
  {
    id: "medical",
    name: "보건 · 의료직",
    middle: [
      { id: "health", name: "보건 의료 종사자", small: ["간호조무사", "의료 행정 사무원", "보건 사무원"] }
    ]
  },
  {
    id: "service",
    name: "미용 · 여행 · 숙박 · 음식 · 경비 · 청소직",
    middle: [
      { id: "serviceOps", name: "서비스 운영 종사자", small: ["고객 상담원", "서비스 운영 담당자", "시설 안내원"] }
    ]
  },
  {
    id: "sales",
    name: "영업 · 판매 · 운전 · 운송직",
    middle: [
      { id: "salesOps", name: "영업 및 판매 관련직", small: ["영업 지원 사무원", "판매 관리자", "온라인 판매원"] }
    ]
  },
  {
    id: "construction",
    name: "건설 · 채굴직",
    middle: [
      { id: "architecture", name: "건축 · 토목공학 기술자 및 시험원", small: ["건축 기술자", "토목 기술자", "건설 안전 관리자"] }
    ]
  },
  {
    id: "production",
    name: "설치 · 정비 · 생산직",
    middle: [
      { id: "machine", name: "기계 · 로봇공학 기술자 및 시험원", small: ["기계 정비원", "생산 관리원", "품질 관리원"] }
    ]
  },
  {
    id: "farm",
    name: "농림어업직",
    middle: [
      { id: "farmOps", name: "농림어업 관련직", small: ["농업 기술자", "임업 종사자", "농산물 품질 관리자"] }
    ]
  }
];
const areaCatalog = [
  {
    id: "seoul",
    name: "서울특별시",
    children: []
  },
  {
    id: "incheon",
    name: "인천광역시",
    children: []
  },
  {
    id: "gyeonggi",
    name: "경기",
    children: ["경기전체", "고양시", "과천시", "광명시", "광주시", "구리시", "군포시", "김포시", "남양주시", "부천시", "성남시", "수원시", "시흥시", "안산시", "안양시", "용인시", "의정부시", "파주시", "하남시", "화성시"]
  }
];
let userState = "existing";
let jobState = "has";
let activeTab = 0;
let uploadLoadingTimer;
let uploadNoticeAnchor;
let activeLargeId = jobCatalog[0].id;
let activeMiddleId = jobCatalog[0].middle[1].id;
let selectedJobs = ["일반 사무원"];
let selectedAreas = ["경기 > 고양시", "경기 > 부천시", "서울특별시"];
const completedTabs = new Set();

function renderUserScenario() {
  const isFirst = userState === "first";
  helloTitle.textContent = isFirst
    ? "홍길동 님 안녕하세요. 이력서 작성이 처음이시네요."
    : "홍길동 님 안녕하세요. 이미 작성하신 이력서가 3건 있으시네요.";
  helloCopy.textContent = isFirst
    ? "처음부터 이력서를 작성하거나, 작성해 둔 이력서 문서를 직접 업로드해 AI와 함께 부족한 부분을 채울 수 있습니다."
    : "새 이력서를 처음부터 작성하거나, 기존 이력서를 바탕으로 개선하거나, 작성해 둔 문서를 직접 업로드해 새 이력서로 만들 수 있습니다.";
  firstUserChoices.hidden = !isFirst;
  existingUserChoices.hidden = isFirst;
  resetUploadNotice();
}

function renderJobState() {
  const hasJob = jobState === "has";
  jobHasState.hidden = !hasJob;
  jobNoneState.hidden = hasJob;
  updateWorkspaceGuide();
}

function updateWorkspaceGuide() {
  if (activeTab === 0) {
    const hasJob = jobState === "has";
    guideTitle.textContent = hasJob
      ? "회원정보에 등록된 희망직종을 먼저 확인할게요."
      : "회원정보에 등록된 희망직종이 없어 직접 선택이 필요합니다.";
    guideCopy.textContent = hasJob
      ? "희망직종은 AI가 자기소개서와 경력 요약의 방향을 잡는 기준입니다. 등록된 값을 그대로 사용하거나 변경할 수 있습니다."
      : "AI가 희망직종을 임의로 정하지 않습니다. 이력서 작성을 위해 사용자가 희망직종을 직접 선택해야 합니다.";
    return;
  }

  guideTitle.textContent = tabGuides[activeTab].title;
  guideCopy.textContent = tabGuides[activeTab].copy;
}

function showJobSelectView() {
  if (selectedJobs.length > 0) {
    const firstJob = selectedJobs[0];
    outer: for (const large of jobCatalog) {
      for (const mid of large.middle) {
        if (mid.small.includes(firstJob)) {
          activeLargeId = large.id;
          activeMiddleId = mid.id;
          break outer;
        }
      }
    }
  }
  resumeStepView.classList.add("hidden");
  resumeStepView.classList.remove("flex");
  jobSelectView.classList.remove("hidden");
  jobSelectView.classList.add("flex");
  modalFooter.classList.add("hidden");
  renderJobSelector();
}

function hideJobSelectView() {
  jobSelectView.classList.add("hidden");
  jobSelectView.classList.remove("flex");
  resumeStepView.classList.remove("hidden");
  resumeStepView.classList.add("flex");
  modalFooter.classList.remove("hidden");
}

function showAreaSelectView() {
  resumeStepView.classList.add("hidden");
  resumeStepView.classList.remove("flex");
  areaSelectView.classList.remove("hidden");
  areaSelectView.classList.add("flex");
  modalFooter.classList.add("hidden");
  renderAreaSelector();
}

function hideAreaSelectView() {
  areaSelectView.classList.add("hidden");
  areaSelectView.classList.remove("flex");
  resumeStepView.classList.remove("hidden");
  resumeStepView.classList.add("flex");
  modalFooter.classList.remove("hidden");
}

// ============================================================
// JOBAIF-02-003 필수값 유효성 검사 — 헬퍼
// ============================================================

function isFieldFilled(field) {
  if (field.tagName === "SELECT") return field.selectedIndex > 0;
  return field.value.trim() !== "";
}

function markFieldError(field, message) {
  field.classList.add("field-error-state");
  const label = field.closest("label");
  if (label) {
    const err = document.createElement("p");
    err.className = "validate-error";
    err.textContent = message;
    label.appendChild(err);
  }
}

function markAreaError(container, message) {
  const err = document.createElement("p");
  err.className = "validate-error";
  err.textContent = message;
  container.appendChild(err);
}

function clearFieldErrors(container) {
  container.querySelectorAll(".validate-error").forEach((el) => el.remove());
  container.querySelectorAll(".field-error-state").forEach((el) => {
    el.classList.remove("field-error-state");
  });
}

function scrollToFirstError(panel) {
  const first = panel.querySelector(".field-error-state, .validate-error");
  if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
}

function updateTabStatus(tabIndex, status) {
  initialTabStatuses[tabIndex] = status;
}

// ============================================================
// JOBAIF-02-003 섹션별 validator
// ============================================================

function validateBasic() {
  const panel = document.querySelector("#panel-basic");
  clearFieldErrors(panel);
  let valid = true;

  if (!workspaceResumeTitle.value.trim()) {
    markFieldError(workspaceResumeTitle, "이력서 제목을 입력해 주세요.");
    valid = false;
  }

  if (jobState === "none" && selectedJobs.length === 0) {
    markAreaError(document.querySelector("#jobNoneState"), "희망직종을 1개 이상 선택해 주세요.");
    valid = false;
  }

  if (!valid) scrollToFirstError(panel);
  updateTabStatus(0, valid ? "작성완료" : "부분작성");
  return valid;
}

function validateSchool() {
  const panel = document.querySelector("#panel-school");
  clearFieldErrors(panel);
  let valid = true;
  let anyEntryFilled = false;

  panel.querySelectorAll(".school-entry").forEach((entry) => {
    const selects = entry.querySelectorAll("select");
    const inputs = entry.querySelectorAll("input");
    const typeSelect = selects[0];
    const schoolName = inputs[0];
    const gradDate = inputs[1];
    const statusSelect = selects[1];
    const major = inputs[2];

    const anyFilled = [typeSelect, schoolName, gradDate, statusSelect, major].some(isFieldFilled);
    if (!anyFilled) return;
    anyEntryFilled = true;

    if (!isFieldFilled(typeSelect)) { markFieldError(typeSelect, "학력구분을 선택해 주세요."); valid = false; }
    if (!isFieldFilled(schoolName)) { markFieldError(schoolName, "학교명을 입력해 주세요."); valid = false; }
    if (!isFieldFilled(gradDate)) { markFieldError(gradDate, "졸업연월을 입력해 주세요."); valid = false; }
    if (!isFieldFilled(statusSelect)) { markFieldError(statusSelect, "졸업상태를 선택해 주세요."); valid = false; }
    if (!isFieldFilled(major)) { markFieldError(major, "전공을 입력해 주세요."); valid = false; }
  });

  if (!valid) scrollToFirstError(panel);
  updateTabStatus(1, valid ? (anyEntryFilled ? "작성완료" : "미작성") : "부분작성");
  return valid;
}

function validateCareer() {
  const panel = document.querySelector("#panel-career");
  clearFieldErrors(panel);
  let valid = true;
  let anyEntryFilled = false;

  panel.querySelectorAll(".career-entry").forEach((entry) => {
    const company = entry.querySelector(".career-company");
    const start = entry.querySelector(".career-start");
    const end = entry.querySelector(".career-end");
    const isCurrent = entry.querySelector(".career-current").checked;

    const anyFilled = isFieldFilled(company) || isFieldFilled(start) || (!isCurrent && isFieldFilled(end));
    if (!anyFilled) return;
    anyEntryFilled = true;

    if (!isFieldFilled(company)) { markFieldError(company, "회사명을 입력해 주세요."); valid = false; }
    if (!isFieldFilled(start)) { markFieldError(start, "입사년월을 입력해 주세요."); valid = false; }
    if (!isCurrent && !isFieldFilled(end)) { markFieldError(end, "퇴사년월을 입력하거나 재직중을 선택해 주세요."); valid = false; }
  });

  if (!valid) scrollToFirstError(panel);
  updateTabStatus(2, valid ? (anyEntryFilled ? "작성완료" : "미작성") : "부분작성");
  return valid;
}

function validateActivity() {
  const panel = document.querySelector("#panel-activity");
  clearFieldErrors(panel);
  let valid = true;
  let anyEntryFilled = false;

  panel.querySelectorAll(".activity-entry").forEach((entry) => {
    const typeSelect = entry.querySelectorAll("select")[0];
    const actName = entry.querySelectorAll("input")[0];
    const startDate = entry.querySelectorAll("input")[1];
    const endDate = entry.querySelectorAll("input")[2];

    const anyFilled = [typeSelect, actName, startDate, endDate].some(isFieldFilled);
    if (!anyFilled) return;
    anyEntryFilled = true;

    if (!isFieldFilled(typeSelect)) { markFieldError(typeSelect, "활동구분을 선택해 주세요."); valid = false; }
    if (!isFieldFilled(actName)) { markFieldError(actName, "대외활동명을 입력해 주세요."); valid = false; }
    if (!isFieldFilled(startDate)) { markFieldError(startDate, "시작년월을 입력해 주세요."); valid = false; }
    if (!isFieldFilled(endDate)) { markFieldError(endDate, "종료년월을 입력해 주세요."); valid = false; }
  });

  if (!valid) scrollToFirstError(panel);
  updateTabStatus(3, valid ? (anyEntryFilled ? "작성완료" : "미작성") : "부분작성");
  return valid;
}

function validateCredentialSet(entryClass, getFields, container) {
  let valid = true;
  let anyFilled = false;
  container.querySelectorAll(`.${entryClass}`).forEach((entry) => {
    const fields = getFields(entry);
    if (!fields.some((f) => isFieldFilled(f.el))) return;
    anyFilled = true;
    fields.forEach((f) => {
      if (!isFieldFilled(f.el)) { markFieldError(f.el, f.msg); valid = false; }
    });
  });
  return { valid, anyFilled };
}

function validateCredential() {
  const panel = document.querySelector("#panel-credential");
  clearFieldErrors(panel);
  let allValid = true;

  const edu = validateCredentialSet("education-entry", (entry) => {
    const inp = entry.querySelectorAll("input");
    return [
      { el: inp[0], msg: "교육명을 입력해 주세요." },
      { el: inp[1], msg: "교육기관을 입력해 주세요." },
      { el: inp[2], msg: "시작년월을 입력해 주세요." },
      { el: inp[3], msg: "종료년월을 입력해 주세요." },
    ];
  }, document.querySelector("#educationEntryList"));

  const cert = validateCredentialSet("certificate-entry", (entry) => {
    const inp = entry.querySelectorAll("input");
    return [
      { el: inp[0], msg: "자격증명을 입력해 주세요." },
      { el: inp[1], msg: "발행처를 입력해 주세요." },
      { el: inp[2], msg: "취득년월을 입력해 주세요." },
    ];
  }, document.querySelector("#certificateEntryList"));

  const award = validateCredentialSet("award-entry", (entry) => {
    const inp = entry.querySelectorAll("input");
    return [
      { el: inp[0], msg: "수상명을 입력해 주세요." },
      { el: inp[1], msg: "수여기관을 입력해 주세요." },
      { el: inp[2], msg: "수상년월을 입력해 주세요." },
    ];
  }, document.querySelector("#awardEntryList"));

  const lang = validateCredentialSet("language-entry", (entry) => {
    const sel = entry.querySelectorAll("select");
    const inp = entry.querySelectorAll("input");
    return [
      { el: sel[0], msg: "언어를 선택해 주세요." },
      { el: inp[0], msg: "언어시험명을 입력해 주세요." },
      { el: inp[1], msg: "점수/급을 입력해 주세요." },
      { el: inp[2], msg: "취득년월을 입력해 주세요." },
    ];
  }, document.querySelector("#languageEntryList"));

  if (!edu.valid || !cert.valid || !award.valid || !lang.valid) allValid = false;
  if (!allValid) scrollToFirstError(panel);
  updateTabStatus(4, allValid ? "작성완료" : "부분작성");
  return allValid;
}

function validatePreference() {
  const panel = document.querySelector("#panel-preference");
  clearFieldErrors(panel);
  let valid = true;

  const veteranSelect = document.querySelector("#veteranTypeSelect");
  if (veteranSelect && veteranSelect.value === "군필") {
    const branchSelect = document.querySelector("#veteranBranchSelect");
    const startInput = document.querySelector("#veteranStartInput");
    const endInput = document.querySelector("#veteranEndInput");
    const rankSelect = document.querySelector("#veteranRankSelect");
    if (!isFieldFilled(branchSelect)) { markFieldError(branchSelect, "군별을 선택해 주세요."); valid = false; }
    if (!isFieldFilled(startInput)) { markFieldError(startInput, "입대년월을 입력해 주세요."); valid = false; }
    if (!isFieldFilled(endInput)) { markFieldError(endInput, "전역년월을 입력해 주세요."); valid = false; }
    if (!isFieldFilled(rankSelect)) { markFieldError(rankSelect, "제대계급을 선택해 주세요."); valid = false; }
  }

  if (!valid) scrollToFirstError(panel);
  updateTabStatus(5, valid ? "작성완료" : "부분작성");
  return valid;
}

function validateIntro() {
  const panel = document.querySelector("#panel-intro");
  clearFieldErrors(panel);

  const titleInput = document.querySelector("#introTitle");
  const bodyTextarea = document.querySelector("#introBody");
  const hasAttachment = introAttachmentInput && introAttachmentInput.files.length > 0;
  const titleFilled = titleInput && titleInput.value.trim() !== "";
  const bodyFilled = bodyTextarea && bodyTextarea.value.trim() !== "";

  if (!titleFilled && !bodyFilled && !hasAttachment) {
    updateTabStatus(6, "미작성");
    return true;
  }

  let valid = true;
  if (!hasAttachment) {
    if (!titleFilled) { markFieldError(titleInput, "자기소개서 제목을 입력해 주세요."); valid = false; }
    if (!bodyFilled) { markFieldError(bodyTextarea, "자기소개서 본문을 입력하거나 파일을 첨부해 주세요."); valid = false; }
  }

  if (!valid) scrollToFirstError(panel);
  updateTabStatus(6, valid ? "작성완료" : "부분작성");
  return valid;
}

function validateHope() {
  const panel = document.querySelector("#panel-hope");
  clearFieldErrors(panel);
  let valid = true;

  if (selectedAreas.length === 0) {
    const areaSection = document.querySelector("#hopeSelectedAreaList").closest("section");
    markAreaError(areaSection, "근무지역을 1개 이상 선택해 주세요.");
    valid = false;
  }

  const hasEmployment = panel.querySelectorAll(".employment-option[aria-pressed='true']").length > 0;
  if (!hasEmployment) {
    const empSection = panel.querySelector(".employment-option").closest("section");
    markAreaError(empSection, "고용형태를 1개 이상 선택해 주세요.");
    valid = false;
  }

  if (!valid) scrollToFirstError(panel);
  updateTabStatus(7, valid ? "작성완료" : "부분작성");
  return valid;
}

function validateSection(tabIndex) {
  switch (tabIndex) {
    case 0: return validateBasic();
    case 1: return validateSchool();
    case 2: return validateCareer();
    case 3: return validateActivity();
    case 4: return validateCredential();
    case 5: return validatePreference();
    case 6: return validateIntro();
    case 7: return validateHope();
    default: return true;
  }
}

function showMemberSyncModal() {
  memberSyncModal.classList.remove("hidden");
  memberSyncModal.classList.add("flex");
}

function hideMemberSyncModal() {
  memberSyncModal.classList.add("hidden");
  memberSyncModal.classList.remove("flex");
}

function showSaveError() {
  if (!saveErrorBanner) return;
  saveErrorBanner.classList.remove("hidden");
  panelScrollArea.scrollTop = 0;
}

function hideSaveError() {
  if (saveErrorBanner) saveErrorBanner.classList.add("hidden");
}

function validateForSave() {
  const partialIdx = initialTabStatuses.findIndex((status, idx) => idx < 8 && status === "부분작성");
  if (partialIdx === -1) return true;
  setTab(partialIdx);
  showSaveError();
  return false;
}

function getActiveLarge() {
  return jobCatalog.find((item) => item.id === activeLargeId) || jobCatalog[0];
}

function getActiveMiddle() {
  const large = getActiveLarge();
  return large.middle.find((item) => item.id === activeMiddleId) || large.middle[0];
}

function makeJobButton(label, isActive, onClick) {
  const button = document.createElement("button");
  button.className = `job-option${isActive ? " is-active" : ""}`;
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function makeAreaValue(areaName, childName) {
  if (childName === "경기전체") return "경기전체";
  return childName ? `${areaName} > ${childName}` : areaName;
}

function toggleAreaSelection(name) {
  if (selectedAreas.includes(name)) {
    selectedAreas = selectedAreas.filter((area) => area !== name);
  } else {
    selectedAreas = [...selectedAreas, name];
  }
  renderAreaSelector();
}

function renderAreaSelector() {
  const areaValues = areaCatalog.flatMap((area) => {
    if (area.children.length === 0) return [area.name];
    return area.children.map((childName) => makeAreaValue(area.name, childName));
  });

  areaSmallList.replaceChildren(...areaValues.map((value) => {
    const isSelected = selectedAreas.includes(value);
    const button = makeJobButton(value, isSelected, () => toggleAreaSelection(value));
    button.classList.toggle("is-selected", isSelected);
    return button;
  }));

  renderSelectedAreas();
}

function renderJobSelector() {
  const large = getActiveLarge();
  const middle = getActiveMiddle();
  const keyword = jobKeyword.value.trim();

  jobLargeList.replaceChildren(...jobCatalog.map((item) => makeJobButton(item.name, item.id === activeLargeId, () => {
    activeLargeId = item.id;
    activeMiddleId = item.middle[0].id;
    renderJobSelector();
  })));

  jobMiddleList.replaceChildren(...large.middle.map((item) => makeJobButton(item.name, item.id === activeMiddleId, () => {
    activeMiddleId = item.id;
    renderJobSelector();
  })));

  const smallJobs = middle.small.filter((name) => !keyword || name.includes(keyword));
  jobSmallList.replaceChildren(...smallJobs.map((name) => {
    const isSelected = selectedJobs.includes(name);
    const button = makeJobButton(name, isSelected, () => toggleJobSelection(name));
    button.classList.toggle("is-selected", isSelected);
    button.disabled = !isSelected && selectedJobs.length >= 3;
    return button;
  }));

  renderSelectedJobs();
}

function toggleJobSelection(name) {
  if (selectedJobs.includes(name)) {
    selectedJobs = selectedJobs.filter((job) => job !== name);
  } else if (selectedJobs.length < 3) {
    selectedJobs = [...selectedJobs, name];
  }
  renderJobSelector();
}

function renderSelectedJobs() {
  if (selectedJobs.length === 0) {
    selectedJobList.innerHTML = '<span class="text-sm font-bold text-slate-500">선택된 희망직종이 없습니다.</span>';
    renderHopeSelectedJobs();
    return;
  }

  selectedJobList.replaceChildren(...selectedJobs.map((name) => {
    const chip = document.createElement("span");
    chip.className = "selected-job-chip";
    chip.textContent = name;
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `${name} 삭제`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => toggleJobSelection(name));
    chip.append(removeButton);
    return chip;
  }));
  renderHopeSelectedJobs();
}

function renderHopeSelectedJobs() {
  if (!hopeSelectedJobList) return;
  const jobs = selectedJobs.length
    ? selectedJobs
    : ["시스템 소프트웨어 개발자(프로그래머)", "웹 기획자", "모바일 애플리케이션 프로그래머(앱 · 어플 개발)"];
  hopeSelectedJobList.replaceChildren(...jobs.map((name) => {
    const chip = document.createElement("span");
    chip.className = "selected-job-chip";
    chip.textContent = name;
    return chip;
  }));
}

function renderSelectedAreas() {
  const areaText = selectedAreas.length
    ? selectedAreas
    : ["경기 > 고양시", "경기 > 부천시", "서울특별시"];
  const chips = areaText.map((name) => {
    const chip = document.createElement("span");
    chip.className = "selected-job-chip";
    chip.textContent = name;
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `${name} 삭제`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => toggleAreaSelection(name));
    chip.append(removeButton);
    return chip;
  });

  if (selectedAreaList) selectedAreaList.replaceChildren(...chips);
  renderHopeSelectedAreas();
}

function renderHopeSelectedAreas() {
  if (!hopeSelectedAreaList) return;
  const areaText = selectedAreas.length
    ? selectedAreas
    : ["경기 > 고양시", "경기 > 부천시", "서울특별시"];
  hopeSelectedAreaList.replaceChildren(...areaText.map((name) => {
    const chip = document.createElement("span");
    chip.className = "selected-job-chip";
    chip.textContent = name;
    return chip;
  }));
}

function completeJobSelection() {
  if (selectedJobs.length === 0) {
    guideTitle.textContent = "희망직무를 선택해 주세요.";
    guideCopy.textContent = "희망직종은 최대 3개까지 선택할 수 있습니다. 소분류에서 희망직종을 선택해 주세요.";
    return;
  }

  jobState = "has";
  renderJobState();
  savedJobName.textContent = selectedJobs.join(" / ");
  hideJobSelectView();
}

function completeAreaSelection() {
  renderHopeSelectedAreas();
  hideAreaSelectView();
}

function openWorkspace() {
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
  document.body.style.overflow = "hidden";
  scenarioView.hidden = false;
  workspaceView.classList.add("hidden");
  workspaceView.classList.remove("grid");
  modalFooter.classList.add("hidden");
  renderUserScenario();
  renderJobState();
}

function closeWorkspace() {
  overlay.classList.add("hidden");
  overlay.classList.remove("flex");
  document.body.style.overflow = "";
}

function showParsingResult() {
  scenarioView.hidden = true;
  parsingResultView.classList.remove("hidden");
}

function hideParsingResult() {
  parsingResultView.classList.add("hidden");
}

function startWorkspace() {
  scenarioView.hidden = true;
  hideParsingResult();
  workspaceView.classList.remove("hidden");
  workspaceView.classList.add("grid");
  modalFooter.classList.remove("hidden");
  hideJobSelectView();
  setTab(0);
  renderJobState();
}

function showStartScreen() {
  scenarioView.hidden = false;
  hideParsingResult();
  workspaceView.classList.add("hidden");
  workspaceView.classList.remove("grid");
  modalFooter.classList.add("hidden");
}

function resetUploadNotice() {
  window.clearTimeout(uploadLoadingTimer);
  uploadLoadingModal.classList.add("hidden");
  uploadCompleteNotice.classList.add("hidden");
  uploadedFileName.textContent = "";
}

function showUploadLoading(fileName) {
  resetUploadNotice();
  uploadLoadingModal.classList.remove("hidden");
  uploadLoadingTimer = window.setTimeout(() => {
    uploadLoadingModal.classList.add("hidden");
    showUploadComplete(fileName);
  }, 3000);
}

// 프로토타입 파싱 결과 시뮬레이션 케이스 (순환)
const PROTO_PARSE_CASES = [
  {
    title: "파싱 완료 — 확인이 필요한 항목이 있습니다.",
    desc: "일부 항목의 매핑이 불확실합니다. 결과를 확인 후 이력서에 반영해 주세요.",
    badges: [
      { label: "검토 필요 3건", cls: "bg-orange-100 text-orange-700" },
      { label: "미분류 1건", cls: "bg-slate-100 text-slate-600" },
    ],
  },
  {
    title: "파싱이 완료되었습니다.",
    desc: "모든 항목이 정상적으로 분석되었습니다. 결과를 확인 후 이력서에 반영해 주세요.",
    badges: [
      { label: "반영 가능 12건", cls: "bg-green-100 text-green-700" },
    ],
  },
  {
    title: "파싱 완료 — 미분류 항목이 있습니다.",
    desc: "섹션을 판단하지 못한 항목이 있습니다. 직접 섹션을 지정하거나 제외해 주세요.",
    badges: [
      { label: "반영 가능 9건", cls: "bg-green-100 text-green-700" },
      { label: "미분류 3건", cls: "bg-slate-100 text-slate-600" },
    ],
  },
];
let protoParseIdx = 0;

function showUploadComplete(fileName) {
  if (uploadNoticeAnchor && uploadNoticeAnchor.parentElement) {
    uploadNoticeAnchor.after(uploadCompleteNotice);
  }

  const cas = PROTO_PARSE_CASES[protoParseIdx % PROTO_PARSE_CASES.length];
  protoParseIdx++;

  document.querySelector("#uploadCompleteTitle").textContent = cas.title;
  document.querySelector("#uploadCompleteDesc").textContent = cas.desc;
  document.querySelector("#uploadCompleteStatus").innerHTML = cas.badges
    .map((b) => `<span class="rounded-full px-2.5 py-0.5 text-xs font-extrabold ${b.cls}">${b.label}</span>`)
    .join("");

  uploadedFileName.textContent = fileName ? `업로드 파일: ${fileName}` : "";
  uploadCompleteNotice.classList.remove("hidden");
}

function setTab(index) {
  hideSaveError();
  panels.forEach((panel) => clearFieldErrors(panel));
  if (!jobSelectView.classList.contains("hidden")) hideJobSelectView();
  if (!areaSelectView.classList.contains("hidden")) hideAreaSelectView();
  activeTab = Math.max(0, Math.min(index, tabs.length - 1));
  tabs.forEach((tab, tabIndex) => {
    const isActive = tabIndex === activeTab;
    const isCompleted = completedTabs.has(tabIndex);
    const numberIcon = tab.querySelector("span:first-child");
    const status = tab.querySelector("span:last-child");
    tab.classList.toggle("border", isActive);
    tab.classList.toggle("border-geek-200", isActive);
    tab.classList.toggle("bg-geek-50", isActive);
    tab.classList.toggle("text-geek-700", isActive);
    tab.classList.toggle("text-slate-700", !isActive);
    numberIcon.classList.toggle("bg-geek-600", isActive || isCompleted);
    numberIcon.classList.toggle("bg-slate-200", !isActive && !isCompleted);
    const statusText = isActive ? "진행중" : initialTabStatuses[tabIndex];
    status.textContent = statusText;
    const colorClass = isActive ? "text-geek-700"
      : statusText === "작성완료" ? "text-green-600"
      : statusText === "부분작성" ? "text-amber-500"
      : "text-slate-400";
    const bold = statusText !== "미작성" && statusText !== "대기";
    status.className = `text-xs ${bold ? "font-bold " : ""}${colorClass}`;
  });
  panels.forEach((panel, panelIndex) => panel.classList.toggle("hidden", panelIndex !== activeTab));
  const isFinalStep = activeTab >= 8;
  nextTabButton.hidden = isFinalStep;
  panelCompleteArea.hidden = false;
  completeStepButton.textContent = isFinalStep
    ? "저장 후 종료하기"
    : (activeTab === 7 ? "완료하고 최종 확인" : "완료하고 다음으로 이동");
  updateWorkspaceGuide();
}

function completeCurrentStep() {
  if (activeTab >= 8) {
    if (!validateForSave()) return;
    completedTabs.add(activeTab);
    setTab(activeTab);
    showMemberSyncModal();
    return;
  }
  if (!validateSection(activeTab)) return;
  completedTabs.add(activeTab);
  setTab(activeTab + 1);
}

function renumberSchoolEntries() {
  Array.from(schoolEntryList.querySelectorAll(".school-entry")).forEach((entry, index) => {
    entry.querySelector("strong").textContent = `학력 ${index + 1}`;
    const removeButton = entry.querySelector(".school-remove");
    removeButton.hidden = schoolEntryList.children.length <= 1;
  });
}

function addSchoolEntry() {
  const template = schoolEntryList.querySelector(".school-entry");
  const entry = template.cloneNode(true);
  entry.querySelectorAll("input").forEach((input) => {
    input.value = "";
  });
  entry.querySelectorAll("select").forEach((select) => {
    select.selectedIndex = 0;
  });
  schoolEntryList.append(entry);
  renumberSchoolEntries();
}

function removeSchoolEntry(removeButton) {
  const entry = removeButton.closest(".school-entry");
  if (!entry || schoolEntryList.children.length <= 1) return;
  entry.remove();
  renumberSchoolEntries();
}

function parseYearMonth(value) {
  const match = value.trim().match(/^(\d{4})[.-](\d{1,2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return { year, month };
}

function monthIndex(date) {
  return date.year * 12 + date.month;
}

function updateCareerTotalPeriod() {
  let totalMonths = 0;
  const now = new Date();
  const currentMonth = { year: now.getFullYear(), month: now.getMonth() + 1 };

  careerEntryList.querySelectorAll(".career-entry").forEach((entry) => {
    const start = parseYearMonth(entry.querySelector(".career-start").value);
    const isCurrent = entry.querySelector(".career-current").checked;
    const end = isCurrent ? currentMonth : parseYearMonth(entry.querySelector(".career-end").value);
    if (!start || !end) return;
    const diff = monthIndex(end) - monthIndex(start) + 1;
    if (diff > 0) totalMonths += diff;
  });

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  careerTotalPeriod.textContent = `${String(years).padStart(2, "0")}년 ${String(months).padStart(2, "0")}개월`;
}

function syncCareerCurrentState(entry) {
  const currentCheckbox = entry.querySelector(".career-current");
  const endInput = entry.querySelector(".career-end");
  endInput.disabled = currentCheckbox.checked;
  if (currentCheckbox.checked) endInput.value = "";
  endInput.classList.toggle("opacity-60", currentCheckbox.checked);
  updateCareerTotalPeriod();
}

function renumberCareerEntries() {
  Array.from(careerEntryList.querySelectorAll(".career-entry")).forEach((entry, index) => {
    const removeButton = entry.querySelector(".career-remove");
    removeButton.hidden = careerEntryList.children.length <= 1;
    entry.dataset.index = String(index + 1);
  });
  updateCareerTotalPeriod();
}

function addCareerEntry() {
  const template = careerEntryList.querySelector(".career-entry");
  const entry = template.cloneNode(true);
  entry.querySelectorAll("input").forEach((input) => {
    if (input.type === "checkbox") {
      input.checked = false;
    } else {
      input.value = "";
      input.disabled = false;
      input.classList.remove("opacity-60");
    }
  });
  entry.querySelectorAll("textarea").forEach((textarea) => {
    textarea.value = "";
  });
  careerEntryList.append(entry);
  renumberCareerEntries();
}

function removeCareerEntry(removeButton) {
  const entry = removeButton.closest(".career-entry");
  if (!entry || careerEntryList.children.length <= 1) return;
  entry.remove();
  renumberCareerEntries();
}

function resetCareerEntries() {
  const firstEntry = careerEntryList.querySelector(".career-entry");
  careerEntryList.replaceChildren(firstEntry);
  firstEntry.querySelectorAll("input").forEach((input) => {
    if (input.type === "checkbox") {
      input.checked = false;
    } else {
      input.value = "";
      input.disabled = false;
      input.classList.remove("opacity-60");
    }
  });
  firstEntry.querySelectorAll("textarea").forEach((textarea) => {
    textarea.value = "";
  });
  renumberCareerEntries();
}

function renumberActivityEntries() {
  Array.from(activityEntryList.querySelectorAll(".activity-entry")).forEach((entry, index) => {
    entry.querySelector("strong").textContent = `대외활동 ${index + 1}`;
    const removeButton = entry.querySelector(".activity-remove");
    removeButton.hidden = activityEntryList.children.length <= 1;
  });
}

function addActivityEntry() {
  const template = activityEntryList.querySelector(".activity-entry");
  const entry = template.cloneNode(true);
  entry.querySelectorAll("input, textarea").forEach((field) => {
    field.value = "";
  });
  entry.querySelectorAll("select").forEach((select) => {
    select.selectedIndex = 0;
  });
  activityEntryList.append(entry);
  renumberActivityEntries();
}

function removeActivityEntry(removeButton) {
  const entry = removeButton.closest(".activity-entry");
  if (!entry || activityEntryList.children.length <= 1) return;
  entry.remove();
  renumberActivityEntries();
}

function updatePreferenceSelection() {
  const selectedLabels = Array.from(preferencePanel.querySelectorAll(".preference-option[aria-pressed='true']"))
    .map((button) => button.dataset.preferenceOption);
  selectedPreferenceItems.textContent = selectedLabels.length ? selectedLabels.join(", ") : "선택된 항목 없음";
}

function togglePreferenceOption(button) {
  const isSelected = button.getAttribute("aria-pressed") === "true";
  button.setAttribute("aria-pressed", String(!isSelected));
  button.classList.toggle("bg-white", isSelected);
  button.classList.toggle("text-geek-700", isSelected);
  button.classList.toggle("bg-geek-600", !isSelected);
  button.classList.toggle("text-white", !isSelected);
  updatePreferenceSelection();
}

function togglePressedOption(button) {
  const isSelected = button.getAttribute("aria-pressed") === "true";
  button.setAttribute("aria-pressed", String(!isSelected));
  button.classList.toggle("bg-white", isSelected);
  button.classList.toggle("text-geek-700", isSelected);
  button.classList.toggle("bg-geek-600", !isSelected);
  button.classList.toggle("text-white", !isSelected);
}

function selectResumeTemplate(templateId) {
  reviewPanel.querySelectorAll(".resume-template-option").forEach((button) => {
    const isSelected = button.dataset.template === templateId;
    button.setAttribute("aria-checked", String(isSelected));
    button.classList.toggle("bg-white", !isSelected);
    button.classList.toggle("text-geek-700", !isSelected);
    button.classList.toggle("bg-geek-600", isSelected);
    button.classList.toggle("text-white", isSelected);
  });

  reviewPanel.querySelectorAll(".resume-preview-template").forEach((preview) => {
    preview.classList.toggle("hidden", preview.dataset.templatePreview !== templateId);
  });
}

function syncResumePreviewTitle() {
  if (!workspaceResumeTitle) return;
  const title = workspaceResumeTitle.value.trim() || "AI 이력서 작성 관련 테스트 입니다.";
  document.querySelectorAll(".resume-title-block h4, .simple-head h4").forEach((heading) => {
    heading.textContent = title;
  });
  if (resumeTitleInput) resumeTitleInput.value = title;
}

function formatFileSize(bytes) {
  if (!bytes) return "0KB";
  if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

function getIntroAttachmentText() {
  const file = introAttachmentInput.files[0];
  if (!file) return { text: "선택된 파일 없음", isOverLimit: false };

  const isOverLimit = file.size > 20 * 1024 * 1024;
  return {
    text: `${file.name} (${formatFileSize(file.size)})${isOverLimit ? " · 20MB 초과" : ""}`,
    isOverLimit
  };
}

function syncResumeAttachmentPreview() {
  const attachment = getIntroAttachmentText();
  document.querySelectorAll(".resume-attachment-name").forEach((item) => {
    item.textContent = attachment.text;
    item.classList.toggle("is-warning", attachment.isOverLimit);
  });
}

function updateIntroAttachmentName() {
  const attachment = getIntroAttachmentText();
  if (!introAttachmentInput.files[0]) {
    introAttachmentName.textContent = "선택된 파일 없음";
    introAttachmentName.classList.remove("text-amber-800");
    introAttachmentName.classList.add("text-slate-500");
    syncResumeAttachmentPreview();
    return;
  }

  introAttachmentName.textContent = attachment.text;
  introAttachmentName.classList.toggle("text-amber-800", attachment.isOverLimit);
  introAttachmentName.classList.toggle("text-slate-700", !attachment.isOverLimit);
  introAttachmentName.classList.remove("text-slate-500");
  syncResumeAttachmentPreview();
}

const credentialEntryTypes = {
  education: { listId: "educationEntryList", entryClass: "education-entry", label: "교육" },
  certificate: { listId: "certificateEntryList", entryClass: "certificate-entry", label: "자격증" },
  award: { listId: "awardEntryList", entryClass: "award-entry", label: "수상" },
  language: { listId: "languageEntryList", entryClass: "language-entry", label: "어학능력" }
};

function getCredentialList(type) {
  const config = credentialEntryTypes[type];
  return config ? document.querySelector(`#${config.listId}`) : null;
}

function renumberCredentialEntries(type) {
  const config = credentialEntryTypes[type];
  const list = getCredentialList(type);
  if (!config || !list) return;
  Array.from(list.querySelectorAll(`.${config.entryClass}`)).forEach((entry, index) => {
    entry.querySelector("strong").textContent = `${config.label} ${index + 1}`;
    const removeButton = entry.querySelector(".credential-remove");
    removeButton.hidden = list.children.length <= 1;
  });
}

function resetEntryFields(entry) {
  entry.querySelectorAll("input, textarea").forEach((field) => {
    if (field.type === "checkbox") {
      field.checked = false;
    } else {
      field.value = "";
      field.disabled = false;
      field.classList.remove("opacity-60");
    }
  });
  entry.querySelectorAll("select").forEach((select) => {
    select.selectedIndex = 0;
  });
}

function addCredentialEntry(type) {
  const config = credentialEntryTypes[type];
  const list = getCredentialList(type);
  if (!config || !list) return;
  const template = list.querySelector(`.${config.entryClass}`);
  const entry = template.cloneNode(true);
  resetEntryFields(entry);
  list.append(entry);
  renumberCredentialEntries(type);
}

function removeCredentialEntry(removeButton) {
  const entry = removeButton.closest(".education-entry, .certificate-entry, .award-entry, .language-entry");
  if (!entry) return;
  const type = Object.keys(credentialEntryTypes).find((key) => entry.classList.contains(credentialEntryTypes[key].entryClass));
  const list = getCredentialList(type);
  if (!list || list.children.length <= 1) return;
  entry.remove();
  renumberCredentialEntries(type);
}

document.querySelector("#openAiWorkspace").addEventListener("click", openWorkspace);
document.querySelector("#closeAiWorkspace").addEventListener("click", closeWorkspace);
document.querySelector("#showStart").addEventListener("click", showStartScreen);

document.querySelectorAll("[data-user-state]").forEach((button) => {
  button.addEventListener("click", () => {
    userState = button.dataset.userState;
    renderUserScenario();
  });
});

document.querySelectorAll("[data-job-state]").forEach((button) => {
  button.addEventListener("click", () => {
    jobState = button.dataset.jobState;
    renderJobState();
  });
});

document.querySelectorAll("[data-start-workspace]").forEach((button) => button.addEventListener("click", startWorkspace));
document.querySelectorAll("[data-upload-resume]").forEach((button) => {
  button.addEventListener("click", () => {
    uploadNoticeAnchor = button.closest(".grid");
    resumeUploadInput.value = "";
    resumeUploadInput.click();
  });
});
resumeUploadInput.addEventListener("change", () => {
  const file = resumeUploadInput.files[0];
  if (!file) return;
  showUploadLoading(file.name);
});
document.querySelector("#confirmUploadAnalysis").addEventListener("click", showParsingResult);
document.querySelector("#startWorkspaceFromParsing").addEventListener("click", startWorkspace);
document.querySelector("#showParsingProto").addEventListener("click", () => {
  scenarioView.hidden = true;
  hideParsingResult();
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
  document.body.style.overflow = "hidden";
  showParsingResult();
});
tabs.forEach((tab, index) => tab.addEventListener("click", () => setTab(index)));
document.querySelector("#prevTab").addEventListener("click", () => {
  if (activeTab === 0) {
    showStartScreen();
    return;
  }
  setTab(activeTab - 1);
});
document.querySelector("#nextTab").addEventListener("click", () => setTab(activeTab + 1));
completeStepButton.addEventListener("click", completeCurrentStep);
document.querySelector("#saveErrorClose").addEventListener("click", hideSaveError);
document.querySelector("#memberSyncUpdate").addEventListener("click", () => {
  hideMemberSyncModal();
  closeWorkspace();
});
document.querySelector("#memberSyncSkip").addEventListener("click", () => {
  hideMemberSyncModal();
  closeWorkspace();
});
addSchoolEntryButton.addEventListener("click", addSchoolEntry);
schoolEntryList.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".school-remove");
  if (removeButton) removeSchoolEntry(removeButton);
});
addCareerEntryButton.addEventListener("click", addCareerEntry);
resetCareerEntriesButton.addEventListener("click", resetCareerEntries);
careerEntryList.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".career-remove");
  if (removeButton) removeCareerEntry(removeButton);
});
careerEntryList.addEventListener("input", (event) => {
  if (event.target.matches(".career-start, .career-end")) updateCareerTotalPeriod();
});
careerEntryList.addEventListener("change", (event) => {
  if (event.target.matches(".career-current")) syncCareerCurrentState(event.target.closest(".career-entry"));
});
addActivityEntryButton.addEventListener("click", addActivityEntry);
activityEntryList.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".activity-remove");
  if (removeButton) removeActivityEntry(removeButton);
});
preferencePanel.addEventListener("click", (event) => {
  const optionButton = event.target.closest(".preference-option");
  if (optionButton) togglePreferenceOption(optionButton);
});
document.addEventListener("click", (event) => {
  const employmentButton = event.target.closest(".employment-option");
  if (employmentButton) togglePressedOption(employmentButton);
});
workspaceResumeTitle.addEventListener("input", syncResumePreviewTitle);
reviewPanel.addEventListener("click", (event) => {
  const templateButton = event.target.closest(".resume-template-option");
  if (templateButton) selectResumeTemplate(templateButton.dataset.template);
});
introAttachmentInput.addEventListener("change", updateIntroAttachmentName);
credentialPanel.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-entry]");
  if (addButton) {
    addCredentialEntry(addButton.dataset.addEntry);
    return;
  }
  const removeButton = event.target.closest(".credential-remove");
  if (removeButton) removeCredentialEntry(removeButton);
});

document.querySelector("#changeSavedJob").addEventListener("click", () => {
  showJobSelectView();
});

document.querySelector("#selectJob").addEventListener("click", () => {
  showJobSelectView();
});

document.querySelector("#jobSelectBack").addEventListener("click", hideJobSelectView);
document.querySelector("#jobSelectBackBottom").addEventListener("click", hideJobSelectView);
document.querySelector("#jobSelectComplete").addEventListener("click", completeJobSelection);
document.querySelector("#selectHopeArea").addEventListener("click", showAreaSelectView);
document.querySelector("#areaSelectBack").addEventListener("click", hideAreaSelectView);
document.querySelector("#areaSelectBackBottom").addEventListener("click", hideAreaSelectView);
document.querySelector("#areaSelectComplete").addEventListener("click", completeAreaSelection);
jobKeyword.addEventListener("input", renderJobSelector);

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeWorkspace();
});

renderUserScenario();
renderJobState();
syncResumePreviewTitle();
syncResumeAttachmentPreview();
renderHopeSelectedAreas();
renumberSchoolEntries();
renumberCareerEntries();
renumberActivityEntries();
updatePreferenceSelection();
Object.keys(credentialEntryTypes).forEach(renumberCredentialEntries);

// URL 파라미터로 워크스페이스 자동 오픈
// ?workspace=open  → 작성 방식 선택 화면 (신규 작성)
// ?workspace=edit  → 편집 단계 바로 진입 (이력서 상세 > 수정하기)
const _wsParam = new URLSearchParams(location.search).get("workspace");
if (_wsParam === "open") {
  openWorkspace();
} else if (_wsParam === "edit") {
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
  document.body.style.overflow = "hidden";
  startWorkspace();
}
