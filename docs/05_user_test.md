# User test with another person (T6)

- Tester: one other person, not the author (relation: TO CONFIRM, e.g. friend); answers relayed by the author on 1 December 2026
- Date / device / browser: test done before 1 December 2026 09:50 on the public site; device: TO CONFIRM
- Method: tester uses the public site https://24b031612.freedev.app on their own phone, thinks aloud; the author only watches and writes notes, no hints.

## Tasks
| # | Task given to the tester | Success? | Time | Notes (what was confusing) |
|---|---|---|---|---|
| U1 | "Open the site and tell me in one sentence who this person is." | Yes | not measured | "As soon as I opened the site it said Aitkhozha Ilyas with a photo, I understood right away who it is about." (translated from Russian) |
| U2 | "Switch the site to the language you read most comfortably, then go to the education page." | Yes | not measured | "Switching to a comfortable language is very easy with the switch in the top right corner." (translated from Russian) |
| U3 | "Find where Ilyas worked and for how long." | Yes | not measured | "Easy to find where Ilyas worked and for how long, through the matching tab at the top." (translated from Russian) |
| U4 | "Find his hackathon project on GitHub." | Yes | not measured | "Finding the hackathon project is also very easy, through projects." (translated from Russian) |
| U5 | "Send him a message using the form, but first try to send it empty." | Yes | not measured | "Everything worked fine: I could send it, and the empty one did not send." (translated from Russian) |

## Questions after the test
1. What was the most confusing moment?
2. Was anything hard to read or too small?
3. Which language did you choose, and did any text look wrong or machine-translated?

## Findings and corrections
| ID | Finding | Severity | Correction / decision | Commit |
|---|---|---|---|---|
| UT-01 | All 5 tasks completed without help; no confusing moment reported | - | No change needed | - |
| UT-02 | Tester found the project "through projects" (the menu item is "Experience" / "Тәжірибе" / "Опыт"; "Projects" is the section inside) | Low | Kept: the page title is "Experience & Projects" in all languages, so the label matches what the tester looked for; noted as a possible improvement (rename the menu item to "Experience & Projects") | - |

Limitations of this test: one tester only, answers relayed in writing by the author (no recording, times not measured), the three questions after the test were not asked separately.
