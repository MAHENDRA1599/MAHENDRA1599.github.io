/* GCL Compliance Portal on its own website – bridge for the portal pages (v3.9.2 pages, unchanged).
   The pages were made for Google Apps Script (google.script.run …). This file gives them the same
   google.script object, but every call goes to the portal's API door (doPost { api, args }) on the same
   Apps Script server – same functions, same login, same database. Loaded first, before the page code. */
(function () {
  var EXEC = 'https://script.google.com/macros/s/AKfycbzeaKNR3eQgvski6dMsJi-Xn9JhAvxMTm23qijLzLrdn8pLY9I28pQjmj3qaEdoqDRo5w/exec';
  var BASE = location.origin + location.pathname.replace(/[^\/]*$/, '');     // the folder of this website
  var PAGES = { '62368': 'index.html', '13252': '13252.html', '4250': '4250.html', '302': '302.html' };
  var me = (document.currentScript && document.currentScript.getAttribute('data-std')) || '62368';

  // ---------- which page: ?std=13252 → 13252.html; LMS, client tests and learn-only courses stay on the Google link for now
  var q = new URLSearchParams(location.search), std = q.get('std') || '';
  if (q.has('app') || q.has('org') || q.has('sso') || q.has('portal') || (std && !PAGES[std])) { location.replace(EXEC + location.search + location.hash); return; }
  var want = std || '62368';
  if (want !== me) { location.replace(BASE + PAGES[want] + location.search + location.hash); return; }

  // ---------- server calls
  function call(fn, args) {
    return fetch(EXEC, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: fn, args: args }) })
      .then(function (r) { return r.text().then(function (t) { return { s: r.status, t: t }; }); }, function () { throw new Error('No connection to the portal server. Check the internet and try again.'); })
      .then(function (x) {
        var j; try { j = JSON.parse(x.t.split(EXEC).join(BASE)); } catch (e) { throw new Error('The portal server did not answer correctly (' + x.s + '). Please try again in a minute.'); }
        if (!j || !j.ok) throw new Error((j && j.error) || 'Unknown server error');
        return j.r;
      });
  }
  function runner(ok, fail, uo) {
    return new Proxy({}, { get: function (_, k) {
      if (k === 'withSuccessHandler') return function (f) { return runner(f, fail, uo); };
      if (k === 'withFailureHandler') return function (f) { return runner(ok, f, uo); };
      if (k === 'withUserObject') return function (o) { return runner(ok, fail, o); };
      if (typeof k !== 'string') return undefined;
      return function () {
        var a = Array.prototype.slice.call(arguments);
        call(k, a).then(function (r) { if (ok) ok(r, uo); }, function (e) { if (fail) fail(e, uo); else console.error(k, e); });
      };
    } });
  }
  function upd(m, state, params, hash) {
    var s = new URLSearchParams();
    if (params) Object.keys(params).forEach(function (k) { [].concat(params[k]).forEach(function (v) { s.append(k, v); }); });
    var qs = s.toString();
    history[m](state, '', location.pathname + (qs ? '?' + qs : '') + (hash ? '#' + hash : ''));
  }
  window.google = window.google || {};
  window.google.script = {
    run: runner(null, null, undefined),
    url: { getLocation: function (cb) {
      var p = {}, ps = {};
      new URLSearchParams(location.search).forEach(function (v, k) { if (!(k in p)) p[k] = v; (ps[k] = ps[k] || []).push(v); });
      setTimeout(function () { cb({ parameter: p, parameters: ps, hash: location.hash.replace(/^#/, '') }); }, 0);
    } },
    history: { replace: function (s, p, h) { upd('replaceState', s, p, h); }, push: function (s, p, h) { upd('pushState', s, p, h); }, setChangeHandler: function () { } },
    host: { close: function () { }, setHeight: function () { }, setWidth: function () { }, editor: { focus: function () { } } }
  };
})();
