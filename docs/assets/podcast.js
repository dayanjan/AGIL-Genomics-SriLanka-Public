(function () {
  var audio = document.querySelector(".pod-player audio");
  var seekButtons = Array.prototype.slice.call(document.querySelectorAll("button[data-seek]"));
  var paragraphs = Array.prototype.slice.call(document.querySelectorAll(".transcript-paragraph"));
  var topics = Array.prototype.slice.call(document.querySelectorAll(".episode-topics button[data-seek]"));
  var search = document.getElementById("transcript-search");
  var count = document.getElementById("search-count");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lastUserScroll = 0;
  var active = null;

  seekButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (!audio) return;
      audio.currentTime = Number(button.getAttribute("data-seek"));
      var play = audio.play();
      if (play && play.catch) play.catch(function () {});
    });
  });
  window.addEventListener("scroll", function () { lastUserScroll = Date.now(); }, { passive: true });
  function updatePlaying() {
    if (!audio) return;
    var time = audio.currentTime;
    var next = null;
    paragraphs.forEach(function (paragraph) {
      if (Number(paragraph.getAttribute("data-start")) <= time) next = paragraph;
    });
    if (next !== active) {
      if (active) active.removeAttribute("aria-current");
      active = next;
      if (active) {
        active.setAttribute("aria-current", "time");
        if (!reduced && Date.now() - lastUserScroll > 5000 && !isVisible(active)) active.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    var currentTopic = null;
    topics.forEach(function (button) {
      if (Number(button.getAttribute("data-seek")) <= time) currentTopic = button;
      button.removeAttribute("aria-current");
    });
    if (currentTopic) currentTopic.setAttribute("aria-current", "true");
  }
  function isVisible(node) { var r = node.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight; }
  if (audio) audio.addEventListener("timeupdate", updatePlaying);

  var originals = paragraphs.map(function (row) { return row.querySelector("p").textContent; });
  function highlightText(node, query) {
    var text = node.textContent;
    node.textContent = "";
    if (!query) { node.textContent = text; return 0; }
    var lower = text.toLocaleLowerCase();
    var needle = query.toLocaleLowerCase();
    var pos = 0, found = 0, at;
    while ((at = lower.indexOf(needle, pos)) !== -1) {
      node.appendChild(document.createTextNode(text.slice(pos, at)));
      var mark = document.createElement("mark"); mark.textContent = text.slice(at, at + query.length); node.appendChild(mark);
      pos = at + query.length; found++;
    }
    node.appendChild(document.createTextNode(text.slice(pos)));
    return found;
  }
  if (search) search.addEventListener("input", function () {
    var query = search.value.trim(); var matches = 0;
    paragraphs.forEach(function (row, i) { var p = row.querySelector("p"); p.textContent = originals[i]; matches += highlightText(p, query); });
    count.textContent = query ? matches + (matches === 1 ? " match" : " matches") : "";
  });
}());
