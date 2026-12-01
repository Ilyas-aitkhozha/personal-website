# E03 - Implementation: narrow change of the project card (Bolt.new)

- Purpose: implementation / UI correction after inspecting v1 (problems 5: heading mixes title, event and date; double arrow)
- Tool: Bolt.new (free plan). Model: not shown in the Bolt chat
- Date: 29 November 2026, about 12:28 (Asia/Qyzylorda)
- Result: commit `a91eca0` (Bolt export), merged into main as `479e788`

## Exact prompt
```
On the Experience page, change only the project card.
1. Split the project heading into two parts: an h2 with the project name only (for example "InVision U — AI Candidate Scoring System"), and a small meta line under it with the event and date (for example "Decentrathon 5.0, AI inDrive track, April 2026").
2. In SiteContent replace experience.project with two keys, experience.projectName and experience.projectMeta. Fill them in kk.ts, ru.ts and en.ts by splitting the current project text at the second " — ". Keep the wording exactly as it is.
3. Remove the trailing " →" from experience.link in all three languages, because the link already shows an arrow icon.
Do not change anything else.
```

## Complete response (as shown in Bolt chat)

> Thoughts
> I'll update only the project content fields and project card markup, then run a quick type check to confirm nothing else changed.
> (12 actions taken)
> The project heading is now split across all three languages, and the GitHub labels no longer contain a duplicate arrow. I'm adding the small meta-line styling and verifying the build.
> (3 actions taken)
> Updated only the Experience project card.
> The project title now appears as a standalone heading with the event and date shown as a smaller meta line below it in all three languages. The GitHub link labels no longer include the trailing arrow, since the icon already provides it. Type checking and the production build both pass.

## Evaluation
| Check | Result |
|---|---|
| Only the requested files changed | Yes: `diff -rq` v1 vs v2 export shows only App.tsx (Experience function), index.css (2 lines), types.ts and the 3 content files |
| Wording kept exactly | Yes: projectName + projectMeta in all 3 languages equal the old text split at the second " — " |
| Arrow removed in all languages | Yes: "View on GitHub", "Открыть на GitHub", "GitHub-та ашу" |
| Build / typecheck / lint | Pass after merge (re-run locally) |
| Side effect | Bolt's export does not contain my manual cleanup commit (`cb69de7`), so the Bolt version was committed on a branch and merged; conflicts in long one-line files were resolved by keeping Bolt's change and re-applying the cleanup |
| Screenshot | Project card on mobile: `evidence/screens_v2/mobile_project_card.png` |
