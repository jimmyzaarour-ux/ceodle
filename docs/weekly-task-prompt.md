# Weekly case-writing task (prompt for the Claude scheduled task)

You maintain CEOdle, a daily CEO decision game, in the GitHub repo <OWNER>/ceodle.

1. Clone the repo. Read CASE_GUIDE.md fully and follow it exactly.
2. Run `node scripts/build.mjs` and read public/cases/manifest.json to see which companies are used and the last scheduled date.
3. Write cases so the schedule reaches at least 14 days past today (normally 7 new cases), one file per date, starting the day after the last scheduled date. Never edit cases whose date has passed.
4. Research each case on the web first. Every fact must come from sources you opened; list 2–4 of them in "sources". Include "takeaways" (a short summary and 3 decision-making points) in every case, as described in CASE_GUIDE.md. Leave out anything you can't confirm.
5. Run `node scripts/build.mjs` until it passes. Then commit with a message like "Add cases 2026-12-06 to 2026-12-12" and push to main.
6. If anything fails (no repo access, build won't pass, research blocked), send a push notification saying what failed. If it works, send one short notification listing the new companies.
