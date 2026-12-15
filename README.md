# GCL Compliance Portal – website

https://mahendra1599.github.io – the portal pages (v3.9.2 look and features) served from GitHub Pages.

- `index.html` (IS/IEC 62368-1), `13252.html`, `4250.html`, `302.html`: the portal pages, built from the TRFFILLER repo by `tools/build_site.py`.
- `web.js`: the bridge. It sends the pages' server calls to the Apps Script API (same server, same login, same database).
- `new/`: old test address, now only forwards to the main address.
- `old/index.html`: the earlier frame page around the Google Apps Script link (way back, if ever needed): https://mahendra1599.github.io/old/
