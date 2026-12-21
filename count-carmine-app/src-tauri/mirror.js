// Runs in the game's page before the game's own script (Tauri initialization script).
// Keeps a file copy of the game's localStorage (cc_* keys) in the app data folder and puts it
// back if the webview's own storage was wiped. The marker in the next line is replaced by the
// file's content (or null) before the script runs.
(function () {
  var S = __MIRROR__;
  var skip = { cc_tab: 1, cc_fsync: 1, cc_dev: 1 };
  var mine = function (k) { return /^cc_/.test(k) && !skip[k]; };
  try {
    var has = false;
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k === 'cc_slots' || k.indexOf('cc_save3') === 0) { has = true; break; }
    }
    if (!has && S) for (var n in S) if (mine(n)) localStorage.setItem(n, S[n]);   // never merges
  } catch (e) {}
  var timer = null;
  function flush() {
    timer = null;
    try {
      var o = {}, c = 0;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (mine(k)) { o[k] = localStorage.getItem(k); c++; }
      }
      if (c) window.__TAURI_INTERNALS__.invoke('save_mirror', { json: JSON.stringify(o) });
    } catch (e) {}
  }
  function later() { if (!timer) timer = setTimeout(flush, 1500); }
  var P = Storage.prototype, set = P.setItem, del = P.removeItem;
  P.setItem = function (k, v) { set.call(this, k, v); if (this === localStorage && mine(String(k))) later(); };
  P.removeItem = function (k) { del.call(this, k); if (this === localStorage && mine(String(k))) later(); };
  addEventListener('pagehide', flush);
})();
