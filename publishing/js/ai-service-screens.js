(() => {
  const activateButtons = (buttons, activeButton) => {
    buttons.forEach((button) => {
      button.classList.toggle("is-active", button === activeButton);
      button.setAttribute("aria-pressed", button === activeButton ? "true" : "false");
    });
  };

  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const buttons = Array.from(group.querySelectorAll("[data-tab-target]"));
    const panels = Array.from(document.querySelectorAll(`[data-tab-panel="${group.dataset.tabGroup}"]`));

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activateButtons(buttons, button);
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.tabName !== button.dataset.tabTarget;
        });
      });
    });
  });

  document.querySelectorAll("[data-recommend-state]").forEach((button) => {
    button.addEventListener("click", () => {
      const state = button.dataset.recommendState;
      activateButtons(Array.from(document.querySelectorAll("[data-recommend-state]")), button);
      document.querySelectorAll("[data-recommend-view]").forEach((view) => {
        const isSelected = view.dataset.recommendView === state;
        view.classList.toggle("hidden", !isSelected);
        view.classList.toggle("is-visible", isSelected);
      });
    });
  });

  document.querySelectorAll("[data-parse-state]").forEach((button) => {
    button.addEventListener("click", () => {
      const state = button.dataset.parseState;
      activateButtons(Array.from(document.querySelectorAll("[data-parse-state]")), button);
      document.querySelectorAll("[data-pipeline-status]").forEach((status) => {
        status.classList.toggle("hidden", status.dataset.pipelineStatus !== state);
      });
    });
  });

  document.querySelectorAll("[data-open-print]").forEach((button) => {
    button.addEventListener("click", () => {
      const preview = document.querySelector("#printPreview");
      if (!preview) return;
      preview.classList.add("is-visible");
      preview.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-print-page]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  // ── 대표 이력서 선택 모드 ──────────────────────────────
  const params = new URLSearchParams(window.location.search);
  if (params.get("mode") === "select") {
    const banner = document.getElementById("selectModeBanner");
    if (banner) banner.hidden = false;

    document.querySelectorAll(".select-mode-col").forEach((el) => {
      el.hidden = false;
    });

    document.querySelectorAll(".btn-select-rep").forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = btn.closest("tr");
        const resumeName = btn.dataset.resumeName;

        // 시각적 피드백: 선택 행 강조
        document.querySelectorAll("#resumeTable tbody tr").forEach((r) => {
          r.classList.remove("is-selecting-rep");
        });
        row.classList.add("is-selecting-rep");

        btn.disabled = true;
        btn.innerHTML = '<i class="icon" data-lucide="loader-2"></i> 설정 중…';
        if (window.lucide) window.lucide.createIcons();

        // 잠시 후 맞춤공고추천 페이지로 복귀
        setTimeout(() => {
          window.location.href = "matching-recommend.html?rep=" + encodeURIComponent(resumeName);
        }, 900);
      });
    });
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
})();
