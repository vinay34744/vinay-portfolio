(function () {
  "use strict";

  const config = {
    handle: "Vinay2120",
    profileUrl: "https://codeforces.com/profile/Vinay2120",
    refreshIntervalMs: 5 * 60 * 1000,
    requestGapMs: 2100,
    submissionCount: 8,
    contestHistoryCount: 5,
    upcomingContestCount: 3,
    codechef: {
      handle: "vinay_elk_53",
      profileUrl: "https://www.codechef.com/users/vinay_elk_53",
      apiUrl: "https://codechef-api.vercel.app/handle/vinay_elk_53",
      refreshIntervalMs: 5 * 60 * 1000,
      contestHistoryCount: 5,
      activityDayCount: 8,
    },
  };
  const status = document.getElementById("codeforces-status");
  const updated = document.getElementById("codeforces-updated");
  const content = document.getElementById("codeforces-content");
  const refreshButton = document.getElementById("codeforces-refresh");
  const codechefStatus = document.getElementById("codechef-status");
  const codechefUpdated = document.getElementById("codechef-updated");
  const codechefContent = document.getElementById("codechef-content");
  const codechefRefreshButton = document.getElementById("codechef-refresh");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  let refreshTimer;
  let codechefRefreshTimer;
  let lastSuccess = 0;
  let lastCodechefSuccess = 0;
  let refreshing = false;
  let refreshingCodechef = false;

  if (!status || !updated || !content || !refreshButton || !codechefStatus || !codechefUpdated
    || !codechefContent || !codechefRefreshButton || !navToggle || !navLinks) {
    throw new Error("Programming page is missing required dashboard or navigation elements.");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[character]);
  }

  function delay(milliseconds) {
    return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
  }

  async function getResult(method, parameters) {
    const url = new URL(`https://codeforces.com/api/${method}`);
    Object.entries(parameters).forEach(([key, value]) => url.searchParams.set(key, String(value)));
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`${method} returned HTTP ${response.status}`);
    const payload = await response.json();
    if (payload.status !== "OK") throw new Error(payload.comment || `${method} returned an API error`);
    return payload.result;
  }

  function formatDate(seconds) {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" })
      .format(new Date(seconds * 1000));
  }

  function formatCodechefDate(value) {
    const timestamp = Date.parse(value);
    if (!Number.isFinite(timestamp)) return "Date unavailable";
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(timestamp));
  }

  function formatCountdown(seconds) {
    const totalMinutes = Math.max(0, Math.floor((seconds * 1000 - Date.now()) / 60000));
    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    const minutes = totalMinutes % 60;
    if (days) return `${days}d ${hours}h`;
    if (hours) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

  function renderSubmissions(submissions) {
    const recent = submissions
      .filter((submission) => submission && submission.problem)
      .slice(0, config.submissionCount);
    if (!recent.length) return "<li>No public submissions returned.</li>";
    return recent.map((submission) => {
      const problem = submission.problem;
      const contestId = Number(problem.contestId);
      const index = problem.index || "";
      const problemName = problem.name || "Untitled problem";
      const problemUrl = Number.isFinite(contestId) && contestId > 0 && index
        ? `https://codeforces.com/contest/${contestId}/problem/${encodeURIComponent(index)}`
        : config.profileUrl;
      const verdict = submission.verdict === "OK"
        ? "Accepted"
        : (submission.verdict || "In progress").replaceAll("_", " ").toLowerCase();
      const date = Number.isFinite(submission.creationTimeSeconds)
        ? formatDate(submission.creationTimeSeconds)
        : "Time unavailable";
      const language = submission.programmingLanguage || "Language unavailable";
      const acceptedClass = submission.verdict === "OK" ? " is-accepted" : "";
      return `<li>
        <a href="${escapeHtml(problemUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(problemName)}</a>
        <span class="submission-verdict${acceptedClass}">${escapeHtml(verdict)}</span>
        <small>${escapeHtml(date)} · ${escapeHtml(language)}</small>
      </li>`;
    }).join("");
  }

  function renderContestHistory(ratings) {
    const recent = ratings.slice(-config.contestHistoryCount).reverse();
    if (!recent.length) return "<li>No rated contests found for this profile yet.</li>";
    return recent.map((contest) => {
      const delta = Number(contest.newRating) - Number(contest.oldRating);
      const ratingChange = Number.isFinite(delta) ? `${delta > 0 ? "+" : ""}${delta}` : "—";
      const contestName = contest.contestName || "Codeforces contest";
      const updatedAt = Number(contest.ratingUpdateTimeSeconds);
      return `<li>
        <a href="https://codeforces.com/contest/${Number(contest.contestId)}" target="_blank" rel="noopener noreferrer">${escapeHtml(contestName)}</a>
        <small>Rank ${Number(contest.rank) || "—"} · rating change ${escapeHtml(ratingChange)} · ${escapeHtml(Number.isFinite(updatedAt) ? formatDate(updatedAt) : "Date unavailable")}</small>
      </li>`;
    }).join("");
  }

  function renderUpcomingContests(contests) {
    const upcoming = contests
      .filter((contest) => contest && contest.phase === "BEFORE" && contest.startTimeSeconds > Date.now() / 1000)
      .sort((left, right) => left.startTimeSeconds - right.startTimeSeconds)
      .slice(0, config.upcomingContestCount);
    if (!upcoming.length) return "<li>No upcoming contests are listed right now.</li>";
    return upcoming.map((contest) => {
      const durationMinutes = Math.max(0, Math.floor((contest.durationSeconds || 0) / 60));
      const duration = durationMinutes >= 60
        ? `${Math.floor(durationMinutes / 60)}h ${durationMinutes % 60}m`
        : `${durationMinutes}m`;
      return `<li>
        <a href="https://codeforces.com/contests" target="_blank" rel="noopener noreferrer">${escapeHtml(contest.name || "Codeforces contest")}</a>
        <small>Starts in ${escapeHtml(formatCountdown(contest.startTimeSeconds))} · ${escapeHtml(formatDate(contest.startTimeSeconds))} · ${duration}</small>
      </li>`;
    }).join("");
  }

  function showData(profile, submissions, ratings, contests) {
    const user = profile[0];
    if (!user || !Array.isArray(submissions) || !Array.isArray(ratings) || !Array.isArray(contests)) {
      throw new Error("Codeforces returned an unexpected response shape");
    }
    document.getElementById("codeforces-handle").textContent = user.handle || config.handle;
    document.getElementById("codeforces-rank").textContent = user.rank || "Unrated";
    document.getElementById("codeforces-rating").textContent = user.rating ?? "Unrated";
    document.getElementById("codeforces-max-rating").textContent = user.maxRating ?? "—";
    document.getElementById("codeforces-submissions").innerHTML = renderSubmissions(submissions);
    document.getElementById("codeforces-history").innerHTML = renderContestHistory(ratings);
    document.getElementById("codeforces-upcoming").innerHTML = renderUpcomingContests(contests);
    content.hidden = false;
  }

  function renderCodechefHistory(ratingData) {
    const recent = ratingData
      .filter((contest) => contest && typeof contest === "object")
      .sort((left, right) => Date.parse(right.end_date || "") - Date.parse(left.end_date || ""))
      .slice(0, config.codechef.contestHistoryCount);
    if (!recent.length) return "<li>No rated contests found for this profile yet.</li>";
    return recent.map((contest) => {
      const code = typeof contest.code === "string" && /^[a-z0-9_-]+$/i.test(contest.code)
        ? contest.code
        : "";
      const url = code ? `https://www.codechef.com/${encodeURIComponent(code)}` : config.codechef.profileUrl;
      const name = contest.name || "CodeChef contest";
      const rating = contest.rating ?? "—";
      const rank = contest.rank ?? "—";
      const date = formatCodechefDate(contest.end_date);
      return `<li>
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a>
        <small>Rating ${escapeHtml(rating)} · Rank ${escapeHtml(rank)} · ${escapeHtml(date)}</small>
      </li>`;
    }).join("");
  }

  function renderCodechefActivity(heatMap) {
    const recent = heatMap
      .filter((entry) => entry && typeof entry.date === "string" && Number.isFinite(Date.parse(entry.date)))
      .sort((left, right) => Date.parse(right.date) - Date.parse(left.date))
      .slice(0, config.codechef.activityDayCount);
    if (!recent.length) return "<li>No recent activity data is available.</li>";
    return recent.map((entry) => {
      const count = Number(entry.value);
      const activity = Number.isFinite(count) ? count : "—";
      return `<li><strong>${escapeHtml(formatCodechefDate(entry.date))}</strong>
        <small>Activity count: ${escapeHtml(activity)}</small></li>`;
    }).join("");
  }

  function showCodechefData(data) {
    if (!data || data.success !== true || !Array.isArray(data.ratingData) || !Array.isArray(data.heatMap)) {
      throw new Error("CodeChef returned an unexpected response shape.");
    }

    document.getElementById("codechef-name").textContent = data.name || config.codechef.handle;
    document.getElementById("codechef-handle").textContent = config.codechef.handle;
    document.getElementById("codechef-rating").textContent = data.currentRating ?? "—";
    document.getElementById("codechef-high-rating").textContent = data.highestRating ?? "—";
    document.getElementById("codechef-stars").textContent = data.stars || "—";
    document.getElementById("codechef-global-rank").textContent = data.globalRank ?? "—";
    document.getElementById("codechef-country-label").textContent = data.countryName
      ? `${data.countryName} rank`
      : "Country rank";
    document.getElementById("codechef-country-rank").textContent = data.countryRank ?? "—";
    document.getElementById("codechef-history").innerHTML = renderCodechefHistory(data.ratingData);
    document.getElementById("codechef-activity").innerHTML = renderCodechefActivity(data.heatMap);
    codechefContent.hidden = false;
  }

  async function refresh() {
    if (refreshing || document.hidden) return;
    refreshing = true;
    refreshButton.disabled = true;
    refreshButton.textContent = "Refreshing…";
    status.dataset.state = "loading";
    status.textContent = lastSuccess
      ? "Refreshing public Codeforces activity…"
      : "Loading public Codeforces activity…";
    try {
      const profile = await getResult("user.info", { handles: config.handle });
      await delay(config.requestGapMs);
      const submissions = await getResult("user.status", {
        handle: config.handle,
        from: 1,
        count: config.submissionCount,
      });
      await delay(config.requestGapMs);
      const ratings = await getResult("user.rating", { handle: config.handle });
      await delay(config.requestGapMs);
      const contests = await getResult("contest.list", { gym: false });
      showData(profile, submissions, ratings, contests);
      lastSuccess = Date.now();
      status.dataset.state = "success";
      status.textContent = "Public Codeforces data is up to date.";
      updated.textContent = `Last checked ${new Date(lastSuccess).toLocaleString()}.`;
    } catch (error) {
      status.dataset.state = "error";
      const detail = error instanceof Error ? error.message : "Unknown API error";
      status.textContent = `Could not refresh Codeforces activity: ${detail}. The profile link is still available.`;
    } finally {
      refreshing = false;
      refreshButton.disabled = false;
      refreshButton.textContent = "Refresh Codeforces";
      scheduleRefresh();
    }
  }

  async function refreshCodechef() {
    if (refreshingCodechef || document.hidden) return;
    refreshingCodechef = true;
    codechefRefreshButton.disabled = true;
    codechefRefreshButton.textContent = "Refreshing…";
    codechefStatus.dataset.state = "loading";
    codechefStatus.textContent = lastCodechefSuccess
      ? "Refreshing public CodeChef activity…"
      : "Loading public CodeChef activity…";
    try {
      const response = await fetch(config.codechef.apiUrl, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`CodeChef API returned HTTP ${response.status}`);
      const data = await response.json();
      showCodechefData(data);
      lastCodechefSuccess = Date.now();
      codechefStatus.dataset.state = "success";
      codechefStatus.textContent = "Public CodeChef profile, contest, and activity data are up to date.";
      codechefUpdated.textContent = `Last checked ${new Date(lastCodechefSuccess).toLocaleString()}.`;
    } catch (error) {
      codechefStatus.dataset.state = "error";
      const detail = error instanceof Error ? error.message : "Unknown API error";
      codechefStatus.textContent = `Could not refresh CodeChef activity: ${detail}. The official profile link is still available.`;
    } finally {
      refreshingCodechef = false;
      codechefRefreshButton.disabled = false;
      codechefRefreshButton.textContent = "Refresh CodeChef";
      scheduleCodechefRefresh();
    }
  }

  function scheduleRefresh(delayMs = config.refreshIntervalMs) {
    window.clearTimeout(refreshTimer);
    if (document.hidden) return;
    refreshTimer = window.setTimeout(() => {
      void refresh();
    }, delayMs);
  }

  function scheduleCodechefRefresh(delayMs = config.codechef.refreshIntervalMs) {
    window.clearTimeout(codechefRefreshTimer);
    if (document.hidden) return;
    codechefRefreshTimer = window.setTimeout(() => {
      void refreshCodechef();
    }, delayMs);
  }

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open", !expanded);
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
      navToggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    }
  });
  refreshButton.addEventListener("click", () => void refresh());
  codechefRefreshButton.addEventListener("click", () => void refreshCodechef());
  document.addEventListener("visibilitychange", () => {
    window.clearTimeout(refreshTimer);
    if (document.hidden) return;
    const elapsed = Date.now() - lastSuccess;
    if (!lastSuccess || elapsed >= config.refreshIntervalMs) {
      void refresh();
    } else {
      scheduleRefresh(config.refreshIntervalMs - elapsed);
    }
  });
  document.addEventListener("visibilitychange", () => {
    window.clearTimeout(codechefRefreshTimer);
    if (document.hidden) return;
    const elapsed = Date.now() - lastCodechefSuccess;
    if (!lastCodechefSuccess || elapsed >= config.codechef.refreshIntervalMs) {
      void refreshCodechef();
    } else {
      scheduleCodechefRefresh(config.codechef.refreshIntervalMs - elapsed);
    }
  });
  if (!document.hidden) {
    void refresh();
    void refreshCodechef();
  }
})();
