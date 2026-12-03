# How to write a CEOdle case

The weekly case-writing task follows this guide. Follow it when writing cases by hand too.

## Where cases go

One file per day: `public/cases/YYYY-MM-DD.json`. The file name is the date the case goes live (the player's local date). Never edit or reorder a case once its date has passed. Players' streaks and shared results refer to it.

Before writing new cases, run `node scripts/build.mjs`. It lists the cases already scheduled and fails if any file is malformed. Run it again after writing. A failing build means Cloudflare won't deploy, so the live site is never broken by a bad file.

## Choosing cases

- Use a real, well-documented decision point: a famous turnaround, pivot, crisis, bet or blunder that general readers have heard of or would find interesting.
- Never repeat a company/story already in `public/cases/`. The same company is allowed only for a clearly different era and story (e.g. Apple 1997 vs. Apple 2007).
- Mix it up across a week: industries, decades, countries, successes and failures. At least one case a week should be one where the real leader made a 🟥 call.
- Pick stories where the three decisions happen in order and build on each other.
- Avoid ongoing litigation, tragedies told for entertainment, and stories about private individuals. Stick to public companies and public figures acting in their business role.

## Accuracy rules

- Research every case on the web before writing it. Every number, date and outcome must come from at least one reliable source (major news outlets, company filings or releases, business school case summaries, Wikipedia backed by its citations).
- If you can't confirm a figure, leave it out or use a clearly rounded description ("about", "roughly").
- List 2–4 real source URLs in `sources`. Only use URLs you actually opened.
- Don't invent quotes. Don't put words in real people's mouths.
- Verdicts are hindsight judgments: 2 = best call, 1 = defensible, 0 = bad call. Be fair and explain the outcome in the reveal.

## Writing style

Plain, short sentences a busy reader can follow on a phone. Write in the second person ("You're the CEO…"). No jargon without a quick explanation. Make the three options all sound plausible at the time. The right answer should not be obvious from the wording. Vary which letter (A/B/C) holds the real CEO's choice.

## JSON format

```json
{
  "date": "2026-12-06",
  "company": "Company name",
  "era": "1997–2001",
  "role": "You're <name>, <role> at <company>. (≤220 chars)",
  "brief": "The situation in 2–3 sentences. (≤450 chars)",
  "ticker": [
    { "value": "$1.04B", "label": "net loss, FY1997" },
    { "value": "~3%", "label": "US market share" },
    { "value": "Dozens", "label": "of product models" }
  ],
  "decisions": [
    {
      "year": "1997",
      "title": "Short headline (≤70 chars)",
      "context": "What's happening at this moment. (≤400 chars)",
      "options": [
        { "text": "Option A (≤220 chars)", "verdict": 2, "ceo": true },
        { "text": "Option B", "verdict": 0, "ceo": false },
        { "text": "Option C", "verdict": 1, "ceo": false }
      ],
      "reveal": "What the leader actually did and what happened. (≤600 chars)"
    }
  ],
  "epilogue": "How the story ended. (≤450 chars)",
  "takeaways": {
    "summary": "1–2 sentences on how the three decisions fit together, in plain words. (≤300 chars)",
    "outcome": "One short sentence on how the company ended up: the key figure or result. (≤160 chars)",
    "points": [
      "A decision-making lesson, not a company fact. (≤140 chars)",
      "Second lesson.",
      "Third lesson."
    ]
  },
  "sources": [
    { "title": "Publication: article title", "url": "https://..." }
  ]
}
```

Takeaways: shown in a "Case summary" box on the results page, in this order: the summary (bold), the outcome, then the 3 points. If `outcome` is missing the page falls back to the epilogue, but always write one. The summary must only restate facts already in the case. Each of the 3 points is a short, general lesson about decision-making (for example "Fix the core before chasing growth."), written so a reader could use it in their own work. Don't just repeat the outcome.

Rules the build checks: exactly 3 ticker items (value ≤14 chars), exactly 3 decisions, exactly 3 options each, exactly one `"ceo": true` per decision, at least one verdict of 1 or 2 per decision, at least one https source, and `date` must match the file name. If `takeaways` is present it must have a summary and exactly 3 points (a missing `takeaways` only prints a note, but always include it).
