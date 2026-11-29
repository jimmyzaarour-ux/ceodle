# CEOdle

A daily CEO decision game. Static site: plain HTML, CSS and JavaScript, plus one JSON file per daily case. No framework, no database, no server.

```
public/            ← the website (Cloudflare serves this folder)
  index.html       ← the game
  about.html, privacy.html
  siteUrl: "https://playceodle.com",        ← site URL, launch date, AdSense IDs
  cases/           ← one JSON file per day, plus manifest.json (generated)
  ads.txt          ← fill in once AdSense approves you
scripts/build.mjs  ← validates cases and writes cases/manifest.json
CASE_GUIDE.md      ← rules and format for writing cases
```

## Run it locally

```
node scripts/build.mjs
npx serve public      # or: python3 -m http.server -d public 8080
```

## Go live (about 20 minutes, free)

1. **GitHub:** create a free account at github.com, then create a new repository named `ceodle`. Upload everything in this folder (drag and drop works: "Add file" → "Upload files").
2. **Cloudflare Pages:** create a free account at dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git → pick the `ceodle` repo. Settings:
   - Framework preset: None
   - Build command: `node scripts/build.mjs`
   - Build output directory: `public`
   
   Click Deploy. In about a minute the site is live at `ceodle.pages.dev` (or similar).
3. **Domain:** buy one in Cloudflare (Domain Registration → Register, at cost price) or anywhere else. In your Pages project → Custom domains → add it. Then set `siteUrl` in `public/config.js`.

From then on, every change pushed to GitHub (including new case files) redeploys the site automatically. If a case file is broken, the build fails and the previous version stays live.

## New cases every day

Cases are scheduled ahead as dated files. A weekly Claude scheduled task researches and writes the next 7 cases following `CASE_GUIDE.md`, runs the build check and commits them to GitHub. If the supply ever runs out, the game shows an "encore" case from the archive instead of breaking.

## Ads (later)

Google AdSense usually wants a custom domain, a privacy policy (included), an about page (included), real original content and some traffic history before approving a site.

1. Apply at adsense.google.com with your domain.
2. When approved, put your publisher ID (`ca-pub-…`) and ad unit IDs into `public/config.js`, and the line Google gives you into `public/ads.txt`.
3. Replace `CONTACT_EMAIL_HERE` in `public/privacy.html`.
4. If you have visitors in the EU/UK, turn on Google's consent message (AdSense → Privacy & messaging) before serving ads there.

Ad slots appear after the result card and above the footer. They stay hidden until configured.
