(function () {
  var progress = document.querySelector(".reader-progress span");
  var article = document.querySelector(".chapter-body");
  var sections = Array.prototype.slice.call(document.querySelectorAll(".chapter-body section.level2[id]"));
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-section]"));
  var prev = document.querySelector(".mobile-section-nav .prev");
  var next = document.querySelector(".mobile-section-nav .next");
  var current = 0;

  function setCurrent(id) {
    var found = sections.findIndex(function (section) { return section.id === id; });
    if (found >= 0) current = found;
    links.forEach(function (link) {
      if (link.getAttribute("data-section") === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (!sections.length) return;
    var p = sections[Math.max(0, current - 1)];
    var n = sections[Math.min(sections.length - 1, current + 1)];
    prev.href = "#" + p.id; prev.textContent = current ? "← " + shortLabel(p) : "Chapter steps";
    prev.setAttribute("aria-label", current ? "Previous section: " + heading(p) : "Back to the chapter steps");
    if (!current) prev.href = "./";
    next.href = "#" + n.id; next.textContent = current < sections.length - 1 ? heading(n) + " →" : "Practice quiz →";
    next.setAttribute("aria-label", current < sections.length - 1 ? "Next section: " + heading(n) : "Go to the practice quiz");
    if (current === sections.length - 1) next.href = "practice-quiz.html";
  }
  function shortLabel(section) { var m = heading(section).match(/^(\d+\.\d+)/); return m ? m[1] : heading(section); }
  function heading(section) { var h = section.querySelector("h2"); return h ? h.textContent.trim() : "section"; }
  function updateProgress() {
    if (!progress || !article) return;
    var start = article.getBoundingClientRect().top + window.scrollY;
    var total = Math.max(1, article.offsetHeight - window.innerHeight);
    var pct = Math.max(0, Math.min(100, (window.scrollY - start) / total * 100));
    progress.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.filter(function (entry) { return entry.isIntersecting; }).forEach(function (entry) { setCurrent(entry.target.id); });
    }, { rootMargin: "-18% 0px -65% 0px" });
    sections.forEach(function (section) { observer.observe(section); });
  }
  if (sections.length) setCurrent(sections[0].id);
}());
