(function () {
  "use strict";

  const sections = [...document.querySelectorAll("[data-resume-section]")];
  const sectionLinks = [...document.querySelectorAll(".resume-section-nav a")];
  const printButton = document.querySelector("[data-print-resume]");

  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }

  if (!("IntersectionObserver" in window)) return;

  document.body.classList.add("resume-enhanced");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver((entries) => {
    const active = entries
      .filter((entry) => entry.isIntersecting)
      .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
    if (!active) return;

    sectionLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${active.target.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }, { rootMargin: "-18% 0px -70% 0px", threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));
})();
