// GCL Compliance Portal – website ↔ Apps Script API (v1, session 1 of the move to GitHub Pages)
// The website calls the same api* functions as the old portal pages, through the portal's doPost ({ api, args }).
(function () {
  var EXEC = 'https://script.google.com/macros/s/AKfycbzeaKNR3eQgvski6dMsJi-Xn9JhAvxMTm23qijLzLrdn8pLY9I28pQjmj3qaEdoqDRo5w/exec';
  var PUB = { apiLogin: 1, apiRegister: 1, apiPortalConfig: 1, apiHandoffUse: 1 }; // called without a login token
  var KEY = 'gclWebTok';
  function get() { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function set(t, keep) {
    try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); if (t) (keep ? localStorage : sessionStorage).setItem(KEY, t); } catch (e) { }
  }
  async function call(fn) {
    var args = Array.prototype.slice.call(arguments, 1);
    if (!PUB[fn]) args.unshift(get());
    var res;
    try {
      // text/plain = a "simple" request: no CORS pre-flight, Apps Script answers with Access-Control-Allow-Origin: *
      res = await fetch(EXEC, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: fn, args: args }) });
    } catch (e) { throw new Error('No connection to the portal server. Check the internet and try again.'); }
    var j; try { j = await res.json(); } catch (e) { throw new Error('The portal server did not answer correctly (' + res.status + '). Try again in a minute.'); }
    if (!j || !j.ok) { var m = (j && j.error) || 'Unknown error'; if (/^SESSION/.test(m)) set(''); throw new Error(m); }
    return j.r;
  }
  window.GCL = { EXEC: EXEC, call: call, token: get, setToken: set };
})();
