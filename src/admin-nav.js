'use strict';
/* Detects when the signed-in visitor is an administrator and adds an "Admin" link to the menu.
   The check is two steps: the visitor's own profile row says is_admin (a quick hint), then the server confirms it
   and returns the private address of the admin panel. Non-admins never contact the admin API and never see the
   address. Real protection stays on the server: /api/admin re-checks the admin flag on every request. */
(function () {
  var cfg = window.VS_CONFIG || {};
  var SESSION = 'vs.session', CACHE = 'vs.adm';
  var ADMIN_TTL = 6 * 3600 * 1000, OTHER_TTL = 10 * 60 * 1000;
  if (!cfg.supabaseUrl || !cfg.anonKey) return;

  function readJson(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function writeJson(k, v) { try { if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch (e) {} }
  function uid(s) {
    if (!s) return '';
    if (s.user && s.user.id) return s.user.id;
    try { return JSON.parse(atob(String(s.access_token).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub || ''; } catch (e) { return ''; }
  }

  // a usable session: reuse the page's own session helper when it exists (sign-in pages), otherwise refresh here
  async function session() {
    if (window.VS && window.VS.session) return window.VS.session();
    var s = readJson(SESSION); if (!s || !s.access_token) return null;
    if (s.expires_at - 60 > Date.now() / 1000) return s;
    try {
      var r = await fetch(cfg.supabaseUrl + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: cfg.anonKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: s.refresh_token }) });
      var d = await r.json(); if (!r.ok || !d.access_token) { return null; }
      var n = { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: d.expires_at || Math.floor(Date.now() / 1000) + (d.expires_in || 3600), user: d.user || s.user };
      writeJson(SESSION, n); return n;
    } catch (e) { return null; }
  }

  var pending = null;
  /** check(force) -> { admin: boolean, path: string } */
  function check(force) {
    if (pending && !force) return pending;
    pending = (async function () {
      var raw = readJson(SESSION), id = uid(raw);
      if (!id) { writeJson(CACHE, null); return { admin: false, path: '' }; }
      var c = readJson(CACHE), age = c ? Date.now() - (c.ts || 0) : Infinity;
      if (!force && c && c.id === id && age < (c.admin ? ADMIN_TTL : OTHER_TTL)) return { admin: !!c.admin, path: c.path || '' };
      var s = await session();
      if (!s) { if (c && c.id === id && c.admin) return { admin: true, path: c.path || '' }; return { admin: false, path: '' }; }
      var res = { admin: false, path: '' };
      try {
        var r = await fetch(cfg.supabaseUrl + '/rest/v1/profiles?select=is_admin&id=eq.' + encodeURIComponent(id), { headers: { apikey: cfg.anonKey, Authorization: 'Bearer ' + s.access_token } });
        var rows = r.ok ? await r.json() : [];
        if (rows && rows[0] && rows[0].is_admin === true) {
          var a = await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.access_token }, body: JSON.stringify({ action: 'me' }) });
          if (a.ok) { var j = await a.json(); if (j && /^\/[A-Za-z0-9\-_]+$/.test(j.path || '')) res = { admin: true, path: j.path }; }
        }
      } catch (e) { if (c && c.id === id && c.admin) return { admin: true, path: c.path || '' }; return res; }
      writeJson(CACHE, { id: id, admin: res.admin, path: res.path, ts: Date.now() });
      return res;
    })();
    return pending;
  }
  window.VSAdmin = { check: check };

  function addLinks(path) {
    document.querySelectorAll('[data-auth-link]').forEach(function (l) {
      var prev = l.previousElementSibling;
      if (prev && prev.hasAttribute('data-admin-link')) { prev.setAttribute('href', path); return; }
      var a = document.createElement('a'); a.className = l.className; a.href = path; a.textContent = 'Admin'; a.setAttribute('data-admin-link', '');
      l.parentNode.insertBefore(a, l);
    });
  }

  function run() {
    if (!readJson(SESSION)) { writeJson(CACHE, null); return; }
    var p = location.pathname.replace(/\/+$/, '');
    check().then(function (r) { if (r.admin && r.path && p !== r.path) addLinks(r.path); }).catch(function () {});
  }
  // wait one tick so the sign-in script (loaded after this one) has defined window.VS
  setTimeout(run, 0);
})();
