const sampleResumes = {
  "resume-001": {
    id: "resume-001",
    title: "공공기관 행정지원 이력서",
    updatedAt: "2026.06.10",
    percent: 46
  },
  "resume-002": {
    id: "resume-002",
    title: "콘텐츠 운영 담당자 이력서",
    updatedAt: "2026.05.28",
    percent: 71
  },
  "resume-003": {
    id: "resume-003",
    title: "청년지원사업 운영 이력서",
    updatedAt: "2026.05.03",
    percent: 32
  }
};

const stateMap = {
  noResume: {
    selectedResumeId: null,
    chipHighlight: "alert",
    showResumeList: false,
    label: "이력서 미등록",
    title: "이력서를 등록하면 AI 맞춤 공고를 추천받을 수 있어요",
    desc: "회원정보만으로는 이력서 기반 매칭 입력 완료율을 계산하지 않습니다. 먼저 매칭에 사용할 이력서를 작성해 주세요.",
    percent: 0,
    chips: ["0%", "이력서 없음", "작성 필요"],
    profileMissing: ["관심키워드", "고용형태", "희망연봉"],
    resumeMissing: ["기준 이력서"],
    profileRoute: "마이페이지 > 회원정보 수정 > 취업추천 정보",
    profileAction: "회원정보 보완",
    resumeRoute: "마이페이지 > 취업활동 > 이력서관리 > 이력서 작성",
    resumeAction: "이력서 작성하기",
    panel: false
  },
  needsResumeChoice: {
    selectedResumeId: null,
    chipHighlight: "alert",
    showResumeList: true,
    label: "기준 미선택",
    title: "AI 매칭에 사용할 이력서를 선택해 주세요",
    desc: "이력서가 여러 개 있으면 서로 다른 이력서 정보를 합쳐 계산하지 않습니다. 하나의 기준 이력서를 선택해야 정확한 입력 완료율을 볼 수 있습니다.",
    percent: 0,
    chips: ["기준 이력서 없음", "보유 이력서 3개", "선택 필요"],
    profileMissing: ["관심키워드", "희망연봉"],
    resumeMissing: ["매칭 기준 이력서 선택"],
    profileRoute: "마이페이지 > 회원정보 수정 > 취업추천 정보",
    profileAction: "회원정보 보완",
    resumeRoute: "마이페이지 > 취업활동 > 이력서관리 > 이력서 선택",
    resumeAction: "기준 이력서 선택",
    panel: false
  },
  insufficient: {
    selectedResumeId: "resume-001",
    chipHighlight: "alert",
    showResumeList: true,
    label: "정보 부족",
    title: "AI 매칭 서비스 제공을 위한 정보가 부족해요",
    desc: "공공기관 행정지원 이력서 기준 46% 입력되었습니다. 회원정보와 이력서 보완 항목을 각각 확인해 주세요.",
    percent: 46,
    chips: ["46%", "회원정보 3개", "이력서 4개"],
    profileMissing: ["관심키워드", "고용형태", "희망연봉"],
    resumeMissing: ["보유기술", "경력사항", "자격증", "취업우대"],
    profileRoute: "마이페이지 > 회원정보 수정 > 취업추천 정보",
    profileAction: "회원정보 보완",
    resumeRoute: "마이페이지 > 취업활동 > 이력서관리 > 이력서 수정 > resume-001",
    resumeAction: "이력서 보완",
    panel: true
  },
  resumeLow: {
    selectedResumeId: "resume-003",
    chipHighlight: "alert",
    showResumeList: true,
    label: "정보 부족",
    title: "기준 이력서의 매칭 정보가 많이 부족해요",
    desc: "청년지원사업 운영 이력서 기준 32% 입력되었습니다. 기준 이력서의 경력, 기술, 자격증 정보를 먼저 보완해 주세요.",
    percent: 32,
    chips: ["32%", "회원정보 3개", "이력서 5개"],
    profileMissing: ["관심키워드", "고용형태", "희망연봉"],
    resumeMissing: ["보유기술", "경력사항", "자격증", "학력", "취업우대"],
    profileRoute: "마이페이지 > 회원정보 수정 > 취업추천 정보",
    profileAction: "회원정보 보완",
    resumeRoute: "마이페이지 > 취업활동 > 이력서관리 > 이력서 수정 > resume-003",
    resumeAction: "이력서 보완",
    panel: true
  },
  partial: {
    selectedResumeId: "resume-002",
    chipHighlight: "alert",
    showResumeList: true,
    label: "부분 입력",
    title: "AI 매칭 준비가 거의 끝났어요",
    desc: "콘텐츠 운영 담당자 이력서 기준 71% 입력되었습니다. 회원정보의 희망연봉과 이력서의 자격증 정보를 확인하면 추천 정확도가 높아집니다.",
    percent: 71,
    chips: ["71%", "회원정보 1개", "이력서 2개"],
    profileMissing: ["희망연봉"],
    resumeMissing: ["자격증", "취업우대 동의"],
    profileRoute: "마이페이지 > 회원정보 수정 > 희망근무 조건",
    profileAction: "희망연봉 입력",
    resumeRoute: "마이페이지 > 취업활동 > 이력서관리 > 이력서 수정 > resume-002",
    resumeAction: "부족 항목 확인",
    panel: true
  },
  complete: {
    selectedResumeId: "resume-002",
    chipHighlight: "ok",
    showResumeList: true,
    label: "준비 완료",
    title: "AI 매칭 준비가 완료되었습니다",
    desc: "콘텐츠 운영 담당자 이력서와 회원정보 기준 10개 매칭 항목이 모두 산정 가능합니다.",
    percent: 100,
    chips: ["100%", "회원정보 완료", "이력서 완료"],
    profileMissing: [],
    resumeMissing: [],
    profileRoute: "",
    profileAction: "",
    resumeRoute: "마이페이지 > 취업활동 > 맞춤공고추천",
    resumeAction: "맞춤공고추천 보기",
    panel: false
  }
};

const banner = document.querySelector("[data-ai-banner]");
const stateButtons = Array.from(document.querySelectorAll("[data-ai-state]"));
const scoreRing = document.querySelector("[data-ai-score-ring]");
const scoreText = document.querySelector("[data-ai-score-text]");
const label = document.querySelector("[data-ai-label]");
const title = document.querySelector("[data-ai-title]");
const desc = document.querySelector("[data-ai-desc]");
const chips = document.querySelector("[data-ai-chips]");
const context = document.querySelector("[data-ai-context]");
const profileAction = document.querySelector("[data-ai-profile-action]");
const resumeAction = document.querySelector("[data-ai-resume-action]");
const routeTitle = document.querySelector("[data-route-title]");
const routeDesc = document.querySelector("[data-route-desc]");
const missingPanel = document.querySelector("[data-missing-panel]");
const missingGroups = document.querySelector("[data-missing-groups]");
const resumeCards = Array.from(document.querySelectorAll("[data-resume-card]"));
const resumeSelectButtons = Array.from(document.querySelectorAll("[data-select-resume]"));
const resumeCardGrid = document.querySelector(".resume-card-grid");

let currentStateName = banner?.dataset.initialState || "insufficient";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getState() {
  return stateMap[currentStateName] || stateMap.insufficient;
}

function getResumeLabel(state) {
  if (!state.selectedResumeId) return "기준 이력서 미선택";
  const resume = sampleResumes[state.selectedResumeId];
  if (!resume) return "기준 이력서 확인 필요";
  return `${resume.title} · ${resume.updatedAt}`;
}

function renderChips(state) {
  if (!chips) return;
  const firstClass = state.chipHighlight === "ok" ? "is-ok" : "is-alert";
  chips.innerHTML = state.chips
    .map((chip, index) => `<span class="ai-chip ${index === 0 ? firstClass : ""}">${escapeHtml(chip)}</span>`)
    .join("");
}

function renderContext(state) {
  if (!context) return;

  const profileCount = state.profileMissing.length;
  const resumeCount = state.resumeMissing.length;

  const profileText = profileCount
    ? "보완대상:" + escapeHtml(state.profileMissing.join(", "))
    : "보완 필요 항목 없음";
  const resumeText = resumeCount
    ? "보완대상:" + escapeHtml(state.resumeMissing.join(", "))
    : "보완 필요 항목 없음";

  const countBadge = (n) => n
    ? `<span class="ai-context-count">${n}개 보완 필요</span>`
    : `<span class="ai-context-count is-ok">완료</span>`;

  context.innerHTML = `
    <div class="ai-context-box">
      <div class="ai-context-head">
        <strong>회원정보 공통값</strong>
        ${countBadge(profileCount)}
      </div>
      <span>${profileText}</span>
    </div>
    <div class="ai-context-box">
      <div class="ai-context-head">
        <strong>${escapeHtml(getResumeLabel(state))}</strong>
        ${countBadge(resumeCount)}
      </div>
      <span>${resumeText}</span>
    </div>
  `;
}

function renderMissingGroup(groupTitle, groupDesc, items, sourceType) {
  const list = items.length
    ? items.map((item) => `
      <li class="missing-item" data-missing-item="${escapeHtml(sourceType)}-${escapeHtml(item)}">
        <div>
          <strong>${escapeHtml(item)}</strong>
          <span>${escapeHtml(groupDesc)}</span>
        </div>
        <button type="button" data-focus-missing="${escapeHtml(sourceType)}-${escapeHtml(item)}">
          ${sourceType === "profile" ? "회원정보 수정" : "이력서 수정"}
        </button>
      </li>
    `).join("")
    : `<li class="missing-item"><div><strong>완료</strong><span>보완이 필요한 항목이 없습니다.</span></div></li>`;

  return `
    <section class="missing-group">
      <h3>${escapeHtml(groupTitle)}</h3>
      <p>${escapeHtml(groupDesc)}</p>
      <ul class="missing-list">${list}</ul>
    </section>
  `;
}

function renderMissingPanel(state) {
  if (!missingGroups) return;
  missingGroups.innerHTML = [
    renderMissingGroup("회원정보 보완", "회원 단위 공통값이며 마이페이지 회원정보에서 보완합니다.", state.profileMissing, "profile"),
    renderMissingGroup("기준 이력서 보완", "선택된 이력서 1건의 저장값만 기준으로 보완합니다.", state.resumeMissing, "resume")
  ].join("");
}

function updateActions(state) {
  if (profileAction) {
    profileAction.hidden = !state.profileRoute;
    profileAction.textContent = state.profileAction || "회원정보 보완";
  }
  if (resumeAction) {
    resumeAction.hidden = !state.resumeRoute;
    resumeAction.textContent = state.resumeAction || "이력서 보완";
  }
}

function updateRoute(route, detail) {
  if (routeTitle) routeTitle.textContent = route;
  if (routeDesc) routeDesc.textContent = detail;
}

function updateSelectedResume(state) {
  resumeCards.forEach((card) => {
    const isSelected = card.dataset.resumeCard === state.selectedResumeId;
    card.classList.toggle("is-selected", isSelected);

    const badge = card.querySelector("[data-resume-base-badge]");
    if (badge) badge.hidden = !isSelected;

    const btn = card.querySelector("[data-select-resume]");
    if (btn) {
      btn.disabled = isSelected;
      btn.textContent = isSelected ? "✓ 현재 기준 이력서" : "매칭 기준으로 사용";
    }
  });
}

function renderState(stateName) {
  const state = stateMap[stateName];
  if (!state) return;

  currentStateName = stateName;
  scoreRing?.style.setProperty("--score", state.percent);
  if (scoreText) scoreText.textContent = String(state.percent);
  if (label) label.textContent = state.label;
  if (title) title.textContent = state.title;
  if (desc) desc.textContent = state.desc;

  renderChips(state);
  renderContext(state);
  renderMissingPanel(state);
  updateActions(state);
  updateSelectedResume(state);
  if (resumeCardGrid) resumeCardGrid.hidden = !state.showResumeList;

  stateButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.aiState === stateName);
  });

  banner?.classList.remove("is-dismissed");
  missingPanel?.classList.remove("is-open");
  updateRoute("대기 중", "버튼을 클릭하면 회원정보 수정, 이력서 수정, 기준 이력서 선택 대상이 이 영역에 표시됩니다.");
}

function openMissingPanel(sourceType) {
  if (!missingPanel) return;
  missingPanel.classList.add("is-open");
  missingPanel.querySelectorAll(".missing-item").forEach((item) => item.classList.remove("is-focused"));
  const target = missingPanel.querySelector(`[data-missing-item^="${sourceType}-"]`);
  target?.classList.add("is-focused");
  missingPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

stateButtons.forEach((button) => {
  button.addEventListener("click", () => renderState(button.dataset.aiState));
});

profileAction?.addEventListener("click", () => {
  const state = getState();
  updateRoute(state.profileRoute, "회원정보 기반 매칭 항목을 보완하는 이동 예시입니다.");
  openMissingPanel("profile");
});

resumeAction?.addEventListener("click", () => {
  const state = getState();
  updateRoute(state.resumeRoute, `${getResumeLabel(state)} 기준으로 이력서 항목을 보완하는 이동 예시입니다.`);
  if (state.panel) openMissingPanel("resume");
});

missingGroups?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-focus-missing]");
  if (!button) return;
  const state = getState();
  const target = button.dataset.focusMissing || "";
  const isProfile = target.startsWith("profile-");
  const route = isProfile ? state.profileRoute : state.resumeRoute;

  missingGroups.querySelectorAll(".missing-item").forEach((item) => {
    item.classList.toggle("is-focused", item.dataset.missingItem === target);
  });
  updateRoute(route, `${button.textContent.trim()} 항목으로 이동하는 정적 예시입니다.`);
});

resumeSelectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const resumeId = button.dataset.selectResume;
    if (resumeId === "resume-002") {
      renderState("partial");
    } else if (resumeId === "resume-003") {
      renderState("resumeLow");
    } else {
      renderState("insufficient");
    }
    updateRoute("매칭 기준 이력서 변경", `${sampleResumes[resumeId]?.title || "선택한 이력서"}를 AI 매칭 기준으로 사용하는 예시입니다.`);
  });
});

renderState(currentStateName);
