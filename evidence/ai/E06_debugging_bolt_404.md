# E06 - Debugging: unknown language path showed Home instead of 404 (Bolt.new)

- Purpose: debugging a defect found on the deployed site
- Tool: Bolt.new (free plan). Model: not shown in the Bolt chat
- Date: 29 November 2026, about 12:58 (Asia/Qyzylorda)
- Result: commit 80fd364
- Defect found by: manual check of the public URL https://24b031612.freedev.app/abc (screenshot `evidence/deploy_v1/defect_abc_shows_home.png`)
- Failed criterion: AC-14 (unknown path shows the 404 page). The initial prompt already required "An unknown lang also shows NotFound", but the first version did not implement it and Bolt's summary did not mention it.
- Note: Bolt's free daily token limit was reached right after this exchange.

## Exact prompt
```
Bug found on the deployed site: opening /abc (or /xx/contact) shows the English Home page instead of the NotFound page. Expected (acceptance criterion AC-14): any path whose first segment is not kk, ru or en must show the NotFound page with the 404 text in all three languages, and the header language switcher must still work from it.
Please find the cause, explain it in one or two sentences, and fix it with the smallest change. Do not change anything else.
```

## Complete response (as shown in Bolt chat)

> Thoughts
> I'll inspect the route matching and diagnostics, then make the smallest routing-only fix and verify the affected paths compile correctly.
> (2 actions taken)
> Cause: the dynamic `/:lang` route accepts any first segment, while `useSite` silently falls back to English, so invalid language URLs render normal pages. I'll add a single language guard around the localized routes so invalid segments render the existing multilingual 404 page.
> (3 actions taken)
> The cause was that the `/:lang` route accepted any language code, while invalid codes silently fell back to English. I added a small route guard so `/abc`, `/xx/contact`, and similar paths now show the existing 404 page in all three languages, while the header language switcher still works. Type checking and the production build pass.

## Evaluation
| Check | Result |
|---|---|
| Cause matches my own diagnosis | Yes: before asking Bolt I located the same cause (`/:lang` matches any word, `useSite()` falls back to `en`) |
| Change is minimal | Yes: only `src/App.tsx` changed - new `LanguageGuard` component and nested routes under `/:lang` |
| `/abc`, `/xx/contact`, `/en/unknown` show 404 | Yes (local Playwright run, h1 "Бет табылмады" + title "Page not found") |
| Valid pages still work | Yes: `/en`, `/kk/education`, `/ru/contact` |
| Language switcher from 404 | Yes: from `/abc` clicking РУС opens `/ru` (Russian Home) |
| Remaining issue (not fixed, for review) | The 404 page has three `<h1>` elements (one per language) and `<html lang="en">` although it shows three languages |
