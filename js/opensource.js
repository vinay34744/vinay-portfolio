(function () {
  "use strict";

  const CONFIG = {
    username: "vinay34744",
    profileUrl: "https://github.com/vinay34744",
    snapshotUrl: "data/contributions.json",
    cacheKey: "vinay-oss-curated-cache-v2",
    cacheTtlMs: 15 * 60 * 1000,
  };

  // Keep this manually reviewed list authoritative; live API discovery must not expand it.
  const CURATED_CONTRIBUTION_IDS = new Set(["entireio/entire-graph#438"]);

  const el = {
    status: document.getElementById("oss-status"),
    statusText: document.getElementById("oss-status-text"),
    updated: document.getElementById("oss-updated"),
    refreshBtn: document.getElementById("oss-refresh"),
    statPrs: document.getElementById("stat-merged-prs"),
    statOrgs: document.getElementById("stat-orgs"),
    statOrgsNote: document.getElementById("stat-orgs-note"),
    statRepos: document.getElementById("stat-repos"),
    filters: document.getElementById("oss-filters"),
    searchInput: document.getElementById("oss-search"),
    searchClear: document.getElementById("oss-search-clear"),
    resultsMeta: document.getElementById("oss-results-meta"),
    grid: document.getElementById("oss-grid"),
  };

  if (!el.grid || !el.filters || !el.status || !el.statusText) return;

  let contributions = [];
  let activeFilter = "all";
  let searchQuery = "";
  let isRefreshing = false;

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);
  }

  function safeUrl(value, fallback = CONFIG.profileUrl) {
    try {
      const parsed = new URL(String(value));
      return parsed.protocol === "https:" || parsed.protocol === "http:"
        ? parsed.href
        : fallback;
    } catch {
      return fallback;
    }
  }

  function formatDate(isoString) {
    const timestamp = Date.parse(isoString || "");
    if (!Number.isFinite(timestamp)) return "Date unavailable";
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(timestamp));
  }

  function setStatus(state, message, updatedText) {
    el.status.dataset.state = state;
    el.statusText.textContent = message;
    if (el.updated) {
      el.updated.textContent = updatedText || "";
    }
  }

  function readCache() {
    try {
      const raw = window.sessionStorage.getItem(CONFIG.cacheKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.contributions)) return null;
      if (Date.now() - Number(parsed.cachedAt) > CONFIG.cacheTtlMs) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function writeCache(payload) {
    try {
      window.sessionStorage.setItem(CONFIG.cacheKey, JSON.stringify({
        cachedAt: Date.now(),
        contributions: payload,
      }));
    } catch {
      // sessionStorage may be unavailable in private browsing contexts.
    }
  }

  function normalizeContributionId(fullRepo, number) {
    return `${String(fullRepo).toLowerCase()}#${Number(number)}`;
  }

  function deduplicateAndSort(items) {
    const seen = new Map();
    for (const item of items) {
      if (!item || item.merged !== true || !item.mergedAt || !Number.isFinite(Date.parse(item.mergedAt))) {
        continue;
      }
      const id = normalizeContributionId(item.fullRepo, item.number);
      if (!CURATED_CONTRIBUTION_IDS.has(id)) continue;
      if (!seen.has(id)) {
        seen.set(id, { ...item, id });
      }
    }
    return Array.from(seen.values()).sort(
      (a, b) => Date.parse(b.mergedAt) - Date.parse(a.mergedAt)
    );
  }

  async function loadSnapshot() {
    try {
      const response = await fetch(CONFIG.snapshotUrl, { cache: "no-store" });
      if (!response.ok) return null;
      const data = await response.json();
      if (!data || !Array.isArray(data.contributions)) return null;
      return data;
    } catch {
      return null;
    }
  }

  async function githubJson(url) {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (response.status === 403 || response.status === 429) {
      const remaining = response.headers.get("x-ratelimit-remaining");
      if (remaining === "0" || response.status === 429) {
        const error = new Error("GitHub API rate limit reached");
        error.code = "RATE_LIMIT";
        throw error;
      }
    }
    if (!response.ok) {
      throw new Error(`GitHub API returned HTTP ${response.status}`);
    }
    return response.json();
  }

  async function fetchLiveMergedPrs(snapshotMap) {
    const searchUrl = `https://api.github.com/search/issues?q=${encodeURIComponent(`is:pr author:${CONFIG.username} is:merged`)}&sort=updated&order=desc&per_page=100`;
    const searchData = await githubJson(searchUrl);

    if (!searchData || !Array.isArray(searchData.items)) {
      throw new Error("Unexpected GitHub search response");
    }

    const rawItems = searchData.items.filter((item) => {
      const mergedAt = item?.pull_request?.merged_at;
      return item && item.pull_request && typeof mergedAt === "string" && Number.isFinite(Date.parse(mergedAt));
    });

    const merged = [];

    for (const item of rawItems) {
      const repoUrl = String(item.repository_url || "");
      const parts = repoUrl.split("/").filter(Boolean);
      const repoName = parts.pop() || "";
      const orgLogin = parts.pop() || "";
      const fullRepo = orgLogin && repoName ? `${orgLogin}/${repoName}` : "";
      if (!fullRepo || !item.number) continue;

      const id = normalizeContributionId(fullRepo, item.number);
      const verified = snapshotMap.get(id);
      if (!verified || !CURATED_CONTRIBUTION_IDS.has(id)) continue;

      merged.push({
        ...verified,
        title: item.title || verified.title,
        merged: true,
        mergedAt: item.pull_request.merged_at || verified.mergedAt,
        url: safeUrl(item.html_url || verified.url),
      });
    }

    return deduplicateAndSort(merged);
  }

  function updateStats(items) {
    if (!items.length) {
      el.statPrs.textContent = "—";
      el.statOrgs.textContent = "—";
      el.statRepos.textContent = "—";
      if (el.statOrgsNote) el.statOrgsNote.textContent = "No verified data loaded";
      return;
    }

    const repos = new Set(items.map((item) => item.fullRepo.toLowerCase()));
    const orgAccounts = new Set(
      items
        .filter((item) => item.ownerType === "Organization")
        .map((item) => item.org.toLowerCase())
    );
    const allOwners = new Set(items.map((item) => item.org.toLowerCase()));

    el.statPrs.textContent = String(items.length);
    el.statOrgs.textContent = String(orgAccounts.size);
    el.statRepos.textContent = String(repos.size);

    if (el.statOrgsNote) {
      const orgNames = Array.from(
        new Set(
          items
            .filter((item) => item.ownerType === "Organization")
            .map((item) => item.orgDisplayName || item.org)
        )
      );
      if (allOwners.size > orgAccounts.size) {
        el.statOrgsNote.textContent = `${orgNames.join(", ")} (${allOwners.size} owners total)`;
      } else {
        el.statOrgsNote.textContent = orgNames.join(", ") || "Verified GitHub orgs";
      }
    }
  }

  function getAvailableFilters(items) {
    const counts = {
      all: items.length,
      merged: items.filter((item) => item.merged === true).length,
      "bug-fix": items.filter((item) => item.category === "bug-fix").length,
      feature: items.filter((item) => item.category === "feature").length,
      documentation: items.filter((item) => item.category === "documentation").length,
      organisations: items.filter((item) => item.ownerType === "Organization").length,
    };

    const defs = [
      { key: "all", label: "All Contributions" },
      { key: "merged", label: "Merged PRs" },
      { key: "bug-fix", label: "Bug Fixes" },
      { key: "feature", label: "Features" },
      { key: "documentation", label: "Documentation" },
      { key: "organisations", label: "Organisations" },
    ];

    // Only show categories supported by the actual contribution data.
    return defs
      .filter((def) => def.key === "all" || counts[def.key] > 0)
      .map((def) => ({ ...def, count: counts[def.key] }));
  }

  function renderFilters() {
    if (!contributions.length) {
      el.filters.innerHTML = "";
      return;
    }

    const filters = getAvailableFilters(contributions);
    if (!filters.some((f) => f.key === activeFilter)) {
      activeFilter = "all";
    }

    el.filters.innerHTML = filters.map((filter) => {
      const pressed = filter.key === activeFilter;
      return `<button type="button" class="oss-filter-btn${pressed ? " is-active" : ""}" data-filter="${escapeHtml(filter.key)}" aria-pressed="${pressed}">
        <span>${escapeHtml(filter.label)}</span>
        <span class="oss-filter-count">${filter.count}</span>
      </button>`;
    }).join("");

    el.filters.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter || "all";
        renderFilters();
        renderCards();
      });
    });
  }

  function matchesFilter(item) {
    switch (activeFilter) {
      case "all":
      case "merged":
        return item.merged === true;
      case "bug-fix":
      case "feature":
      case "documentation":
        return item.category === activeFilter;
      case "organisations":
        return item.ownerType === "Organization";
      default:
        return true;
    }
  }

  function matchesSearch(item, query) {
    if (!query) return true;
    const haystack = [
      item.org,
      item.orgDisplayName,
      item.repo,
      item.fullRepo,
      item.title,
      item.summary,
      item.repoLanguage,
      ...(Array.isArray(item.tags) ? item.tags : []),
      ...(Array.isArray(item.changedLanguages) ? item.changedLanguages : []),
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  }

  function renderAvatar(item) {
    const label = String(item.orgDisplayName || item.org || "?").slice(0, 2).toUpperCase();
    if (item.avatarUrl) {
      return `<img class="oss-avatar" src="${escapeHtml(safeUrl(item.avatarUrl, ""))}" alt="${escapeHtml(item.orgDisplayName || item.org)} avatar" width="42" height="42" loading="lazy" data-fallback="${escapeHtml(label)}" />`;
    }
    return `<span class="oss-avatar-fallback" aria-hidden="true">${escapeHtml(label)}</span>`;
  }

  function renderDiffMeta(item) {
    if (!Number.isFinite(item.additions) || !Number.isFinite(item.deletions)) return "";
    const filesLabel = Number.isFinite(item.changedFiles)
      ? ` · ${item.changedFiles} ${item.changedFiles === 1 ? "file" : "files"}`
      : "";
    return `<span class="oss-diff-stats"><span class="oss-diff-add">+${item.additions}</span> <span class="oss-diff-del">−${item.deletions}</span>${filesLabel}</span>`;
  }

  function renderCards() {
    if (!contributions.length) {
      if (el.resultsMeta) el.resultsMeta.textContent = "";
      el.grid.innerHTML = `<article class="oss-empty">
        <h2>Contribution data is currently unavailable</h2>
        <p>Could not reach the GitHub API or load the curated contribution snapshot. You can still inspect every pull request directly on GitHub.</p>
        <a class="opensource-github-btn" href="${escapeHtml(CONFIG.profileUrl)}" target="_blank" rel="noopener noreferrer">View My GitHub Profile ↗</a>
      </article>`;
      return;
    }

    const q = searchQuery.trim().toLowerCase();
    const filtered = contributions.filter((item) => matchesFilter(item) && matchesSearch(item, q));

    if (el.resultsMeta) {
      const noun = filtered.length === 1 ? "contribution" : "contributions";
      el.resultsMeta.textContent = `Showing ${filtered.length} of ${contributions.length} curated merged ${noun}`;
    }

    if (!filtered.length) {
      el.grid.innerHTML = `<article class="oss-empty">
        <h2>No matching contributions</h2>
        <p>No merged pull requests matched your current filter or search query.</p>
        <button type="button" class="opensource-refresh-btn" id="oss-reset-filters">Reset filters</button>
      </article>`;
      const resetBtn = document.getElementById("oss-reset-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeFilter = "all";
          searchQuery = "";
          if (el.searchInput) el.searchInput.value = "";
          if (el.searchClear) el.searchClear.hidden = true;
          renderFilters();
          renderCards();
        });
      }
      return;
    }

    el.grid.innerHTML = filtered.map((item) => {
      const tags = Array.isArray(item.tags) && item.tags.length
        ? `<ul class="oss-tags" aria-label="Technologies and categories">${item.tags.map((tag) => `<li class="oss-tag">${escapeHtml(tag)}</li>`).join("")}</ul>`
        : "";
      const ownerBadge = item.ownerType === "Organization"
        ? `<span class="oss-owner-kind">Org</span>`
        : item.ownerType === "User"
          ? `<span class="oss-owner-kind">Community repo</span>`
          : "";

      return `<article class="oss-card">
        <div class="oss-card-header">
          <div class="oss-org">
            ${renderAvatar(item)}
            <div class="oss-org-text">
              <div class="oss-org-line">
                <span class="oss-org-name">${escapeHtml(item.orgDisplayName || item.org)}</span>
                ${ownerBadge}
              </div>
              <a class="oss-repo-link" href="${escapeHtml(safeUrl(item.repoUrl))}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.fullRepo)}</a>
            </div>
          </div>
          <span class="oss-merged-badge" aria-label="Pull request merged">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5"/></svg>
            Merged
          </span>
        </div>

        <div class="oss-pr-title-row">
          <h2 class="oss-pr-title">
            <a href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
            <span class="oss-pr-number">#${escapeHtml(item.number)}</span>
          </h2>
        </div>

        <p class="oss-pr-desc">${escapeHtml(item.summary)}</p>

        ${tags}

        <div class="oss-card-footer">
          <div class="oss-meta-dates">
            <span><strong>Merged:</strong> ${escapeHtml(formatDate(item.mergedAt))}</span>
            ${renderDiffMeta(item)}
          </div>
          <a class="oss-pr-link" href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer" aria-label="View pull request ${escapeHtml(item.fullRepo)} number ${escapeHtml(item.number)} on GitHub">
            View Pull Request
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>
          </a>
        </div>
      </article>`;
    }).join("");

    // Graceful avatar fallback without inline onerror handlers.
    el.grid.querySelectorAll("img.oss-avatar").forEach((img) => {
      img.addEventListener("error", () => {
        const span = document.createElement("span");
        span.className = "oss-avatar-fallback";
        span.setAttribute("aria-hidden", "true");
        span.textContent = img.dataset.fallback || "GH";
        img.replaceWith(span);
      }, { once: true });
    });
  }

  function applyContributions(items) {
    contributions = deduplicateAndSort(items);
    updateStats(contributions);
    renderFilters();
    renderCards();
  }

  async function loadData(forceRefresh = false) {
    if (isRefreshing) return;
    isRefreshing = true;
    if (el.refreshBtn) {
      el.refreshBtn.disabled = true;
      el.refreshBtn.setAttribute("aria-busy", "true");
    }

    setStatus("loading", "Checking curated contributions with GitHub…", "");

    const snapshot = await loadSnapshot();
    const snapshotItems = snapshot ? deduplicateAndSort(snapshot.contributions) : [];
    const snapshotMap = new Map(snapshotItems.map((item) => [item.id, item]));
    const snapshotDate = snapshot?.verifiedAt ? formatDate(snapshot.verifiedAt) : "recently";

    if (!forceRefresh) {
      const cached = readCache();
      if (cached) {
        applyContributions(cached.contributions);
        setStatus(
          "live",
          "Curated contributions checked against GitHub (cached for this session).",
          `Checked ${formatDate(new Date(cached.cachedAt).toISOString())}`
        );
        isRefreshing = false;
        if (el.refreshBtn) {
          el.refreshBtn.disabled = false;
          el.refreshBtn.removeAttribute("aria-busy");
        }
        return;
      }
    }

    // Show verified snapshot immediately while checking live GitHub API.
    if (snapshotItems.length) {
      applyContributions(snapshotItems);
    }

    try {
      const liveItems = await fetchLiveMergedPrs(snapshotMap);
      writeCache(liveItems);
      applyContributions(liveItems);
      setStatus(
        "live",
        "Curated contributions checked against GitHub public API.",
        `Last checked ${new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date())}`
      );
    } catch (error) {
      const reason = error?.code === "RATE_LIMIT"
        ? "GitHub API rate limit reached"
        : "GitHub API is currently unreachable";
      if (snapshotItems.length) {
        applyContributions(snapshotItems);
        setStatus(
          "snapshot",
          `${reason} — showing curated GitHub snapshot.`,
          `Snapshot verified ${snapshotDate}`
        );
      } else {
        applyContributions([]);
        setStatus("error", `${reason} and no verified local snapshot could be loaded.`, "");
      }
    } finally {
      isRefreshing = false;
      if (el.refreshBtn) {
        el.refreshBtn.disabled = false;
        el.refreshBtn.removeAttribute("aria-busy");
      }
    }
  }

  if (el.searchInput) {
    el.searchInput.addEventListener("input", () => {
      searchQuery = el.searchInput.value;
      if (el.searchClear) el.searchClear.hidden = !searchQuery;
      renderCards();
    });
  }

  if (el.searchClear && el.searchInput) {
    el.searchClear.addEventListener("click", () => {
      searchQuery = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      el.searchInput.focus();
      renderCards();
    });
  }

  if (el.refreshBtn) {
    el.refreshBtn.addEventListener("click", () => {
      void loadData(true);
    });
  }

  void loadData(false);
})();
