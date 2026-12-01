# Release deployment - InfinityFree (1 December 2026)

Checked by the author in Firefox with the developer console open, 10:00 - 10:06 (Asia/Qyzylorda).

| # | Check | Result | Evidence |
|---|---|---|---|
| R-01 | New build is served (new 404 layout: one h1, header present) | Pass | `live_404_remembered_ru.png` |
| R-02 | `/abc` answers a real HTTP 404 and shows the SPA 404 page (E07 F-02) | Pass - console: `GET /abc [HTTP/1.1 404 Not Found]` | `live_abc_http404_console.png` |
| R-03 | 404 page uses the remembered language (E07 F-04) | Pass - Russian first after choosing РУС | `live_404_remembered_ru.png` |
| R-04 | Content-Security-Policy blocks nothing on InfinityFree (styles, font, script, photo load) | Pass - no CSP / "Refused" messages | `live_kk_console.png` |
| R-05 | Kazakh page `/kk` renders | Pass | `live_kk_console.png` |
| R-06 | No console errors | **Fail** - Firefox requests `/favicon.ico` (404) even with an SVG icon link | `live_kk_console.png`; fixed by adding `public/favicon.ico` |

Earlier on 1 December (before uploading the release) the console showed the old CSS file `index-C_lt8M8w.css`, i.e. the versions v1.2-v1.4 had not been uploaded yet; the warning `-webkit-text-size-adjust` seen there is a Firefox notice about a Safari-only CSS property, not an error.
