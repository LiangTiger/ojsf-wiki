(function () {
  function revealLegacySection() {
    if (!location.hash) return;
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    var target = document.getElementById(id);
    if (!target) return;
    var original = target.closest('details.tree-original');
    if (!original) return;
    var changed = !original.open;
    original.open = true;
    if (changed) requestAnimationFrame(function () { target.scrollIntoView(); });
  }
  revealLegacySection();
  window.addEventListener('hashchange', revealLegacySection);
})();
