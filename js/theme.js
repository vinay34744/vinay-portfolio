(function () {
  const preferenceKey = "vinay-portfolio-theme";
  const root = document.documentElement;
  let currentTheme = "light";

  try {
    const savedTheme = window.localStorage.getItem(preferenceKey);
    if (savedTheme === "light" || savedTheme === "dark") currentTheme = savedTheme;
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
  }

  function updateButtons(storageAvailable) {
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      button.setAttribute("aria-pressed", String(currentTheme === "dark"));
      button.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      button.title = storageAvailable
        ? `Switch to ${nextTheme} theme`
        : "Theme changed for this visit, but the preference could not be saved.";
      const label = button.querySelector("[data-theme-label]");
      if (label) label.textContent = `${nextTheme === "dark" ? "Dark" : "Light"} mode`;
    });
  }

  function setTheme(theme) {
    currentTheme = theme;
    root.dataset.theme = theme;
    let storageAvailable = true;

    try {
      window.localStorage.setItem(preferenceKey, theme);
    } catch (error) {
      storageAvailable = false;
      console.warn("Could not save the theme preference.", error);
    }

    updateButtons(storageAvailable);
  }

  root.dataset.theme = currentTheme;

  function initializeThemeControls() {
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        setTheme(currentTheme === "dark" ? "light" : "dark");
      });
    });
    updateButtons(true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeThemeControls, { once: true });
  } else {
    initializeThemeControls();
  }
})();
