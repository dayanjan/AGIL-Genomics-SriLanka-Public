// Step checkboxes on a chapter page. Progress is saved only in this browser (localStorage); no account, nothing sent anywhere.
(function () {
  var list = document.querySelector("ol.steps[data-chapter]");
  if (!list) return;
  var key = "cg-progress-" + list.getAttribute("data-chapter");
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { saved = {}; }
  var boxes = list.querySelectorAll("input[type=checkbox][data-step]");
  var out = document.getElementById("progress-count");
  var bar = document.getElementById("progress-bar");
  function render() {
    var n = 0;
    boxes.forEach(function (b) {
      var li = b.closest("li");
      if (b.checked) { n++; li.classList.add("done"); } else { li.classList.remove("done"); }
    });
    if (out) out.textContent = n + " of " + boxes.length + " steps done";
    if (bar) bar.style.width = (boxes.length ? n / boxes.length * 100 : 0) + "%";
  }
  boxes.forEach(function (b) {
    b.checked = !!saved[b.getAttribute("data-step")];
    b.addEventListener("change", function () {
      saved[b.getAttribute("data-step")] = b.checked;
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
      render();
    });
  });
  render();
})();
