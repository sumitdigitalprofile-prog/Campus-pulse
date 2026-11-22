# Campus Pulse

A private, college-only community demo for the moments between classes. Built with React, TypeScript, and Vite. Everything runs in the browser; no backend, OAuth server, API key, database, or environment variables are needed.

## Run locally

Install [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (Node 22 recommended), then run in this directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`. If the port is occupied, Vite prints the next available port. The production bundle includes its fonts, icons, and illustrations locally and makes no external API or asset requests.

## Build and deploy

```sh
npm run build
npm run preview
```

`npm run build` checks TypeScript and creates `dist/`. `npm run preview` serves that static production build locally. Use a web server rather than double-clicking `index.html`, since the app uses JavaScript modules.

Deploy the contents of `dist/` to any static host:

- **Netlify / Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **Vercel:** choose the Vite framework preset; build command `npm run build`, output directory `dist`.
- **GitHub Pages:** build the project and publish `dist/` using a Pages deployment workflow.
- **Any static server:** upload the contents of `dist/` to the site's document root.

Vite's relative asset base also supports hosting in a subdirectory. The app has a single page with in-memory navigation, so no route rewrites are required. Each deployed origin has its own browser-local demo data.

## Explore the demo

1. Start on **The pulse**: nine fresh posts, category and trust filters, keyword search (including replies), and a yesterday recap containing three more posts. **Now** covers the last four hours, **Today** covers this calendar day, **Trending** ranks the last 48 hours, and **Yesterday** shows the previous day. Search starts in Trending; you can narrow it with a time filter.
2. Open the account switcher or **Try club lead mode** in the verification bar. **Aarav Sharma** can publish Community and Unconfirmed posts. **Riya Verma**, the verified Debate & Cultural Club Lead, can also publish Official / Verified posts. Both have simulated college email and ID verification.
3. Post a confession with **Use my campus pseudonym**. Peers see a pseudonym and an accountability note; the local record retains the originating account ID.
4. Upvote, bookmark, reply, or join a hangout. Saved posts appear under **Saved pulses**. Account-specific selections and earned XP survive page reloads.
5. Explore **Campus radar**. Map markers and location cards filter the feed. Counts reflect today's posts, replies, and hangout joins at each location, rather than real online-user counts.
6. Open **Play & earn**. Complete the three-question trivia quiz or submit a caption, then vote on challenge entries. The leaderboard and current-account XP update immediately.
7. Use **Reset demo data** in the desktop sidebar or account modal on any screen size. Confirming it restores the 12 seeded posts, clears both accounts' interactions, quizzes, challenge submissions, and earned XP, and switches back to Aarav.

## XP rules

| Contribution                       |  XP |
| ---------------------------------- | --: |
| Create a pulse                     | +20 |
| Add a reply                        |  +5 |
| Join a hangout                     |  +5 |
| Upvote a pulse / vote on a caption |  +2 |
| Complete the campus quiz           | +30 |
| Submit a challenge caption         | +30 |

Join, upvote, and vote rewards are awarded once per target per account, even if toggled off and on. The quiz and caption entry are limited to one completion per demo account until reset. Existing leaderboard totals are seeded; newly earned XP is added live.

## Source layout

```text
src/
  App.tsx                    Application shell, navigation, feed filters, demo dialogs
  state.tsx                  Typed reducer, account isolation, XP rules, localStorage
  seedData.ts                Accounts, 12 posts, replies, locations, trivia, rankings
  types.ts                   Shared domain types
  styles.css                 Responsive layouts and interaction states
  components/
    Composer.tsx             New pulse form and pseudonym/source permissions
    PostCard.tsx             Posts, original artwork, replies, upvotes, saves, joins
    Radar.tsx                Illustrated campus map and activity cards
    Play.tsx                 Trivia, creative challenge, leaderboard
    UI.tsx                   Focus-trapped modal, avatars, badges, relative time
tests/
  campus.spec.ts             Desktop and mobile browser interaction checks
```

## Verify and format

```sh
npm run build
npm test
npm run format
```

The Playwright tests use Microsoft Edge's Chromium engine and an isolated production preview on port **4817**. Install Microsoft Edge first, or change `channel: 'msedge'` in `playwright.config.ts` to your installed Chromium channel. To use Playwright's bundled Chromium instead, remove `channel` and run `npx playwright install chromium` once. Desktop and mobile tests cover filters, comments, persistence, permissions, pseudonyms, hangout joins, quiz/challenge XP, reset, corrupt storage recovery, browser errors, and horizontal overflow.

## Demo boundaries

Verification and the community are simulated. There is no real college authentication, peer network, moderation service, or server-enforced anonymity. `localStorage` is inspectable on the device; don't enter sensitive personal information. Changes are local to this browser and do not sync to other devices. If local storage is blocked, an in-app notice explains that activity remains available for the session but will not persist. The seeded notifications and leaderboard provide demo context, not external live data.
