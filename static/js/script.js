(function () {
  "use strict";

  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Spotlight modal controls
  const modal = document.getElementById("spotlight-modal");
  const labelEl = document.getElementById("spotlight-label");
  const categoryEl = document.getElementById("spotlight-category");
  const titleEl = document.getElementById("spotlight-title");
  const descEl = document.getElementById("spotlight-desc");
  const actionEl = document.getElementById("spotlight-action");
  const rerollBtn = document.getElementById("spotlight-reroll");
  const closeBtn = modal ? modal.querySelector(".modal-close") : null;

  let lastFetchFn = null;

  function openModal(item) {
    if (!modal || !item) return;

    const accentClass = {
      blue: "pill-blue",
      green: "pill-green",
      purple: "pill-purple",
      bronze: "pill-bronze",
    }[item.accent] || "pill-blue";

    labelEl.className = "pill " + accentClass;
    labelEl.textContent = item.label || "Surprise Pick";
    categoryEl.textContent = item.category || "Discovery";
    titleEl.textContent = item.title || "Untitled";
    descEl.textContent = item.description || "";
    actionEl.textContent = item.action_text || "Open";
    actionEl.href = item.url || "#";

    if (item.external) {
      actionEl.setAttribute("target", "_blank");
      actionEl.setAttribute("rel", "noopener noreferrer");
    } else {
      actionEl.removeAttribute("target");
      actionEl.removeAttribute("rel");
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  if (rerollBtn) {
    rerollBtn.addEventListener("click", () => {
      if (typeof lastFetchFn === "function") lastFetchFn();
    });
  }

  async function fetchSurprise() {
    lastFetchFn = fetchSurprise;
    try {
      const res = await fetch("/api/surprise");
      if (!res.ok) return;
      const data = await res.json();
      openModal(data);
    } catch (err) {
      console.error("Failed to fetch surprise pick:", err);
    }
  }

  document.querySelectorAll(".js-surprise-trigger").forEach((btn) => {
    btn.addEventListener("click", fetchSurprise);
  });

  // Random Game button
  document.querySelectorAll(".js-random-game").forEach((btn) => {
    const fetchGame = async () => {
      lastFetchFn = fetchGame;
      const category = btn.dataset.category || "";
      const qs = category ? `?category=${encodeURIComponent(category)}` : "";
      try {
        const res = await fetch(`/api/games/random${qs}`);
        if (!res.ok) return;
        const { game } = await res.json();
        openModal({
          label: "🎮 Game Pick",
          accent: "blue",
          category: game.category_name || "Browser Game",
          title: game.name,
          description: game.description,
          url: game.url,
          external: true,
          action_text: "Play Now ↗",
        });
      } catch (err) {
        console.error("Failed to pick random game:", err);
      }
    };
    btn.addEventListener("click", fetchGame);
  });

  // Random Discovery (Experiment / Explore) button
  document.querySelectorAll(".js-random-discovery").forEach((btn) => {
    const fetchDiscovery = async () => {
      lastFetchFn = fetchDiscovery;
      const group = btn.dataset.group || "";
      const category = btn.dataset.category || "";
      const params = new URLSearchParams();
      if (group) params.set("group", group);
      if (category) params.set("category", category);
      try {
        const res = await fetch(`/api/discoveries/random?${params.toString()}`);
        if (!res.ok) return;
        const { discovery } = await res.json();
        openModal({
          label: group === "experiment" ? "🧪 Experiment" : "🌐 Web Corner",
          accent: group === "experiment" ? "purple" : "bronze",
          category: discovery.category || "Discovery",
          title: discovery.name,
          description: discovery.description,
          url: discovery.url,
          external: true,
          action_text: `${btn.dataset.cta || "Open"} ↗`,
        });
      } catch (err) {
        console.error("Failed to pick random discovery:", err);
      }
    };
    btn.addEventListener("click", fetchDiscovery);
  });

  // Generate fresh topics button on /topics
  const generateBtn = document.querySelector(".js-generate-topics");
  const topicsGrid = document.getElementById("topics-grid");
  const sourcePill = document.getElementById("topics-source-pill");

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : String(value);
    return div.innerHTML;
  }

  if (generateBtn && topicsGrid) {
    generateBtn.addEventListener("click", async () => {
      const categoryId = Number(generateBtn.dataset.categoryId);
      const labelSpan = generateBtn.querySelector(".btn-label");
      const originalText = labelSpan ? labelSpan.textContent : generateBtn.textContent;

      const previous = Array.from(topicsGrid.childNodes);
      topicsGrid.setAttribute("aria-busy", "true");
      topicsGrid.innerHTML = '<div class="item-card topic-skeleton" aria-hidden="true"></div>'.repeat(5);
      generateBtn.disabled = true;
      if (labelSpan) labelSpan.textContent = "Generating...";

      try {
        const res = await fetch("/api/topics/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ category_id: categoryId, count: 5 }),
        });
        if (!res.ok) return;
        const data = await res.json();

        if (sourcePill) {
          sourcePill.textContent =
            data.source === "gemini"
              ? "✨ Generated by Gemini AI"
              : "📚 Curated Discovery Bank";
        }

        if (Array.isArray(data.topics) && data.topics.length > 0) {
          const categoryName = data.category ? data.category.name : "Knowledge";
          topicsGrid.innerHTML = data.topics
            .map(
              (topic) => `
              <a href="/topics/${Number(topic.id)}" class="item-card item-card-link card-hover-green">
                <div class="item-card-top">
                  <span class="pill pill-green-soft">${escapeHtml(topic.category_name || categoryName)}</span>
                </div>
                <h3>${escapeHtml(topic.title)}</h3>
                <p class="item-desc">${escapeHtml(topic.description)}</p>
                <span class="card-footer-meta">Open exploration <span aria-hidden="true">→</span></span>
              </a>`
            )
            .join("");
        }
      } catch (err) {
        console.error("Failed to generate topics:", err);
      } finally {
        if (topicsGrid.querySelector(".topic-skeleton")) topicsGrid.replaceChildren(...previous);
        topicsGrid.removeAttribute("aria-busy");
        generateBtn.disabled = false;
        if (labelSpan) labelSpan.textContent = originalText;
      }
    });
  }
})();

