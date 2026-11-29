# Deployment v1 - InfinityFree

- Public URL: https://24b031612.freedev.app
- Date: 29 November 2026, upload about 12:51, checks 12:52 - 12:59 (Asia/Qyzylorda)
- Deployed build: `npm run build` from commit `4ff43dc` (JS `index-yQqe9ORc.js`, CSS `index-C_lt8M8w.css`)
- Method: InfinityFree client area -> Hosting Accounts -> Manage -> File Manager -> `htdocs/` (upload zip of `dist/`, extract)
- SSL: free InfinityFree subdomains are covered by a system-wide certificate; a custom certificate cannot be issued for them (message shown in the SSL Certificates dialog)

## Checks on the public URL (done by the author in a browser)

| # | Check | Result | Evidence |
|---|---|---|---|
| D-01 | Files present in `htdocs`: `index.html`, `.htaccess`, `photo.jpg`, `assets/` | Pass | `filemanager_htdocs.png`, `filemanager_assets.png` |
| D-02 | Site opens over HTTPS on desktop, Kazakh page `/kk/contact` | Pass | `desktop_kk_contact.png` |
| D-03 | Kazakh letters (ә, ғ, қ, ң, ұ, ү, і) render correctly | Pass | `desktop_kk_contact.png`, `mobile_kk_home_*.png` |
| D-04 | Mobile layout (iPhone, Safari) Home in Kazakh, no horizontal scroll | Pass | `mobile_kk_home_top.png`, `mobile_kk_home_bottom.png` |
| D-05 | `http://24b031612.freedev.app` ends on `https://` | Pass (browser) | author's check; some browsers upgrade to HTTPS themselves, so this is recorded as a browser check |
| D-06 | Unknown path `/abc` shows the 404 page (AC-14) | **Fail** - English Home page is shown | `defect_abc_shows_home.png`; fixed in the next commit (E06) |

## Open points
- `photo.jpg` on the host is shown as 328 KB, the build file is 225,817 bytes (220 KB); to confirm with the author which file was uploaded and re-upload the build version.

## Hosting limitations
- InfinityFree's anti-bot protection answers automated clients with an error, so the public site could not be fetched by command-line tools or the assistant's web fetcher. Checks on the live site are done in a real browser by the author; automated tests run against the same build locally (`vite preview`).
- Free plan: no server-side mail is used; the contact form only opens the visitor's mail app (DD-03).
