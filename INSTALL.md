# Installation guide

This guide takes you from nothing to your own live retro-computer portfolio. Pick **one** path in step 2; everything else is shared.

1. [What you need](#1-what-you-need)
2. [Get your own copy](#2-get-your-own-copy)
   - [Option A: Claude](#option-a-claude)
   - [Option B: ChatGPT](#option-b-chatgpt)
   - [Option C: Replit](#option-c-replit)
   - [Option D: Your own computer](#option-d-your-own-computer)
   - [Option E: Only a web browser, no installs](#option-e-only-a-web-browser-no-installs)
3. [Put in your own details](#3-put-in-your-own-details)
4. [Optional: the SECRET.DSK floppy](#4-optional-the-secretdsk-floppy)
5. [Put it online](#5-put-it-online)
6. [Updating it later](#6-updating-it-later)
7. [Troubleshooting](#7-troubleshooting)

---

## 1. What you need

- **Your details**, ideally your resume as text or PDF, plus links to anything you've built. Only add things that are true; the template never fills gaps with made-up content.
- **One of:** an AI assistant that can run code (Claude, ChatGPT, Replit Agent), a computer with [Node.js](https://nodejs.org) 18 or newer, or just a free GitHub account and a browser (option E).
- **A free hosting account** if you want it online: [Netlify](https://www.netlify.com), [Vercel](https://vercel.com), GitHub Pages or Replit.

The project has **zero npm dependencies**, so there is nothing to `npm install`. You can still run `npm install` if your tool insists; it finishes instantly.

---

## 2. Get your own copy

### Option A: Claude

Works in Claude (web, desktop or mobile) when code execution is available, and in Claude Code.

1. Open a new chat.
2. Attach your resume (PDF or text) if you have it.
3. Send this message, filling in the brackets:

   ```text
   Clone https://github.com/cyberatc24/portfolio-website and follow its AGENTS.md
   to turn it into my portfolio.
   My details: [paste resume text, LinkedIn summary, project links, or say "see attached resume"].
   I [do / don't] want the SECRET.DSK floppy.
   When it's built, give me the dist folder as a zip I can drag onto Netlify,
   and also publish it as an artifact so I can preview it.
   ```

4. Answer Claude's questions. It runs `npm run fresh`, fills in `profile.json`, builds the site and checks it.
5. Download the zip and go to [step 5](#5-put-it-online).

**Claude Code (terminal):**

```bash
git clone https://github.com/cyberatc24/portfolio-website.git my-portfolio
cd my-portfolio
claude
```

Then type: `Follow AGENTS.md and make this my portfolio. Here is my resume: ...`. Claude Code reads `CLAUDE.md` automatically.

### Option B: ChatGPT

ChatGPT can't always clone from GitHub, so give it the files directly.

1. On the [repository page](https://github.com/cyberatc24/portfolio-website), click the green **Code** button, then **Download ZIP**.
2. In ChatGPT, start a new chat, attach the ZIP and your resume, and send:

   ```text
   This ZIP is a portfolio website template. Unzip it and read AGENTS.md and INSTALL.md.
   Replace profile.json with my details, using examples/profile.example.json as the shape.
   Use only facts from my resume and this message; leave anything unknown empty.
   Then run "node scripts/build.mjs" if you can run Node, and give me back
   (1) my new profile.json and (2) the dist folder as a zip.
   If you can't run Node, just give me the finished profile.json.
   My details: [...]
   ```

3. You get back either a ready `dist` zip (go to [step 5](#5-put-it-online)) or just `profile.json`. With only `profile.json`, put it into your copy with [option E](#option-e-only-a-web-browser-no-installs) (Netlify builds it for you) or [option D](#option-d-your-own-computer).

If your ChatGPT plan includes **Codex** with GitHub connected, fork the repository first (option E, step 2), then ask Codex: `Follow AGENTS.md in this repo and make it my portfolio. My details: ...`.

### Option C: Replit

1. Sign in to [replit.com](https://replit.com) and click **Create App**, then **Import from GitHub**.
2. Paste `https://github.com/cyberatc24/portfolio-website` and import. The included `.replit` file sets everything up.
3. Open the **Shell** tab and run:

   ```bash
   npm run fresh -- --yes
   ```

4. Open `profile.json` from the file list and replace the sample details with yours (see [step 3](#3-put-in-your-own-details)). Or ask **Replit Agent**: `Follow AGENTS.md and make this my portfolio. My details: ...`.
5. Click **Run**. The preview pane shows your site. Click **Run** again after every change.
6. To publish: click **Deploy**, choose **Static**, and confirm. The build command (`npm run build`) and public directory (`dist`) are already filled in from `.replit`; if not, enter them.

### Option D: Your own computer

1. Install Node.js 18 or newer from [nodejs.org](https://nodejs.org) (the LTS version). Check it in a terminal:

   ```bash
   node -v      # should print v18 or higher
   ```

2. Get the code. With Git:

   ```bash
   git clone https://github.com/cyberatc24/portfolio-website.git my-portfolio
   cd my-portfolio
   ```

   Without Git: download the ZIP (green **Code** button, **Download ZIP**), unzip it, and open a terminal in that folder.

3. Start fresh and preview:

   ```bash
   npm run fresh        # answer y
   npm start            # open http://localhost:3000
   ```

4. Edit `profile.json` in any editor (VS Code, Notepad, TextEdit in plain-text mode). Stop the preview with `Ctrl+C`, then run `npm start` again to see changes.

5. Your finished site is the `dist/` folder. Go to [step 5](#5-put-it-online).

**Windows tip:** use PowerShell or Command Prompt; all commands are the same. If port 3000 is busy: `set PORT=4000 && npm start` (Command Prompt) or `$env:PORT=4000; npm start` (PowerShell).

### Option E: Only a web browser, no installs

Netlify builds the site for you, so you never run anything yourself.

1. Create a free account at [github.com](https://github.com).
2. Open the [repository](https://github.com/cyberatc24/portfolio-website) and click **Fork**, then **Create fork**. You now have your own copy.
3. In your fork, open `examples/profile.example.json`, click the copy icon to copy its contents.
4. Open `profile.json`, click the pencil icon (**Edit**), select everything, paste, and change the sample details to yours (or paste the `profile.json` ChatGPT/Claude made for you). Click **Commit changes**.
5. Delete the previous owner's secret disk: open `secret.json`, click the **⋯** menu, **Delete file**, **Commit changes**. (Skip this if you'll create your own; see [step 4](#4-optional-the-secretdsk-floppy).)
6. Follow [Netlify, connect the repository](#netlify-connect-your-repository-auto-builds). Netlify runs the build and gives you a live link. Every later edit you commit on GitHub goes live in about a minute.

---

## 3. Put in your own details

Everything lives in `profile.json`. Open `examples/profile.example.json` beside it as a guide. General rules:

- Text in `"quotes"`; lists in `[ ]`; keep the commas between items. If the build complains about JSON, paste the file into [jsonlint.com](https://jsonlint.com) to find the missing comma or quote.
- Dates: `"2016"` or `"05/2019"`. For a current job use `"to": "Current"`.
- `""` hides a value. Delete whole items you don't need.
- Plain text only, except fields ending in `Html` (where `<b>bold</b>` is allowed).
- Avoid em dashes; the design uses plain punctuation.

### `site`: names shown around the machine

| Field | Example | Where it shows |
| --- | --- | --- |
| `title` | `"Alex Example \| ALEX.OS"` | Browser tab and link previews |
| `description` | one sentence | Search results |
| `shareDescription` | one short line | WhatsApp/LinkedIn link previews |
| `osName` | `"AlexOS"` | Startup screen |
| `machine` | `"AE-1985"` | Badge on the monitor and computer |
| `promptUser` | `"alex"` | Terminal prompt (`alex@AE-1985`) |
| `handleFirst`, `handleLast` | `"alex"`, `"example"` | Logo in the menu bar |
| `initials` | `"PS"` | Small badges |
| `copyrightYear` | `"2026"` | Footer |
| `diskBoxLabel` | `"DISK FILE 80"` | Label on the floppy box |
| `visitorIp` | `false` | `true` shows each visitor their IP and city on the boot screen and monitor, and can email you about visits. Netlify only; see section 5 |

### `person`

`name`, `location`, `email`, `linkedin`, `website`, `github`, `languages`. Empty links are hidden. If you have an older site, put it in `website` and set `aboutOlderSiteLabel` to the text shown for it.

### `hero`, `northStar`, `about`, `contactLine`

- `hero.headlineBefore` + `headlineHighlight` + `headlineAfter` make the big headline; the middle part is highlighted. Example: `"I turn messy data into"` + `"clear decisions"` + `"for small businesses."`
- `hero.support`: one line under the headline.
- `hero.whoamiLine`: what the terminal prints for `whoami`.
- `northStar`: your goal written as if it already happened, with a date and a number.
- `about`: 3 to 5 sentences in your own voice.
- `contactLine`: one line inviting people to get in touch.
- `experienceIntro` and `yearsLabel`: e.g. `"5 years in data analysis."` and `"5 YEARS · DATA ANALYSIS"`.

### `stickyNotes`

Up to 4 notes on the pegboard: `{ "title": "TODO", "text": "Ship the demo", "color": "yellow" }`. `color` is optional: `yellow` or `blue`.

### `projects`: one floppy disk each

| Field | Required | Notes |
| --- | --- | --- |
| `code` | yes | 2 to 4 capital letters printed on the disk, e.g. `"SHOP"` |
| `file` | no | Disk name, e.g. `"SHOP.DSK"` (default: code + `.DSK`) |
| `category` | yes | `live`, `ai`, `personal`, `security` or `experiment` |
| `color` | no | Override the disk colour, e.g. `"#4F9A5E"` |
| `name` | yes | Project name |
| `status` | yes | e.g. `"LIVE"`, `"IN PROGRESS"`, `"DEMO SOON"` |
| `since` | no | e.g. `"started 2026"` |
| `tagline` | yes | One line on the disk screen |
| `short` | yes | Very short line on the disk box label |
| `card` | yes | 1 to 2 sentences on the project card |
| `cardTag`, `cardLinkNote` | no | Replace the card's status tag / link text |
| `what`, `problem`, `myPart` | yes | What it is, the problem it solves, what you did |
| `tech` | yes | List of tools, e.g. `["Python", "Supabase"]` |
| `worksToday` | yes | List of what already works |
| `planned` | no | List of what's next |
| `worksTodayLabel`, `plannedLabel` | no | Rename those two headings |
| `links` | no | `[{ "label": "Visit site", "url": "https://..." }]`; `"url": ""` shows as plain text |

Order in the file = order of disks in the box.

### `experience`

```json
{ "role": "Data Analyst", "company": "Example Corp, Springfield", "from": "06/2021", "to": "Current",
  "highlights": ["One short win for the Experience binder"],
  "summary": ["Bullet points for the Experience binder"],
  "resume": ["Optional longer bullets for the resume PDF (falls back to summary)"] }
```

Add `"firstJob": true` to your earliest job. Newest job first.

### `skills`

`{ "group": "Analysis", "featured": ["SQL", "Python"], "all": ["SQL", "Python", "Pandas"] }`. `featured` shows on the main page; `all` in the Skills binder.

### `certifications`

```json
{ "name": "Full official name", "short": "Short name", "issuer": "Google", "year": "2020",
  "category": "Data", "status": "done", "credentialId": "optional" }
```

`status` is `done` or `wip` (in progress). `journeyName` changes how it reads on the journey log; `"notOnTimeline": true` hides it there.

### `training`, `education`, `builderJourney`, `learningNow`

- `training`: `{ "topic": "Applied AI", "text": "In progress." }` (or `textHtml`).
- `education`: `{ "degree": "...", "institution": "...", "year": "2019" }`.
- `builderJourney`: milestones on the calendar's journey log: `{ "when": "2025", "title": "Cafe dashboard goes live", "note": "First paying client" }`.
- `learningNow`: same shape, shown as "now".

### `resume`: the downloadable PDF

`roleLine` (title under your name), `summary`, `skills` (`[{ "group": "...", "text": "comma, separated" }]`), `certifications` (list of names), `languages`. Phone is hidden unless you set `"showPhone": true` and `"phone": "..."`; remember it will be public.

### `secret` and `plantTips`

- `secret.hint`: the hint shown on the SECRET.DSK lock screen.
- `plantTips`: little messages the desk plant says when clicked.

### Icons

Replace the files in `public/` (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` 180×180, `icon-512.png`) with your own, keeping the names. They're copied into `dist/` on every build.

After editing, run `npm run build`. You should see:

```text
Built dist/index.html for Your Name: 3 projects, 2 jobs, 4 certifications, secret disk off (run: npm run secret).
```

---

## 4. Optional: the SECRET.DSK floppy

The repository comes with a **sample** disk whose codes are public (visitor `482913`; the admin code is in [SECRET-DISK.md](SECRET-DISK.md)). Replace it with your own codes before you publish, or delete `secret.json`. Full guide: [SECRET-DISK.md](SECRET-DISK.md).

A locked floppy with a hidden message. Visitors need a short numeric **visitor code**; you have a longer **admin code** that lets you change the message and codes from the site.

**Create it:**

```bash
npm run secret
```

Answer the questions (visitor code 4 to 8 digits, admin code at least 6 characters, your message, optional badge text). Or in one line:

```bash
npm run secret -- --visitor 2468 --admin MyAdmin99 --message "Thanks for finding this!" --badge "HIDDEN TRACK"
```

Then `npm run build`. Your codes are **never stored**; `secret.json` only holds encrypted text (AES-256-GCM, PBKDF2 at 600,000 rounds), so it's safe to commit. Use 6 to 8 digits for the visitor code: short codes are easier to guess. Put a clue in `secret.hint` if you want visitors to find the code.

**Change it later from the site:** insert SECRET.DSK, type your admin code, edit the message or codes, and press **Save changes**. The site shows a block of code: copy it, replace everything in `secret.json` with it, run `npm run build` and redeploy. (When the site is published as a Claude artifact and you're signed in as the owner, the change also saves online straight away.)

**Remove it:** delete `secret.json` and rebuild.

**Forgot the admin code?** Run `npm run secret` again to set new codes.

---

## 5. Put it online

Your finished site is the **`dist/` folder**. Pick one host.

### Netlify: drag and drop (fastest, no account linking)

1. Run `npm run build` (or get the dist zip from Claude/ChatGPT and unzip it).
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in.
3. Drag the **`dist` folder** (not the whole project) onto the page.
4. You get a live link in seconds. Rename it under **Site configuration → Change site name**.
5. To update later, open your site in Netlify → **Deploys** → drag the new `dist` folder onto the drop area.

### Netlify: connect your repository (auto-builds)

1. Push your copy to GitHub (or fork it, option E).
2. In Netlify: **Add new site → Import an existing project → GitHub**, pick your repository.
3. Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`. Leave them as they are and click **Deploy**.
4. Every commit to `profile.json` rebuilds and redeploys automatically.

### Netlify: visitor IP strip and email alerts (optional)

With `"visitorIp": true` in `profile.json`, visitors see `CONNECTED FROM <IP> (<city>, <country>)` on the boot screen and a LINK strip under the monitor, with a line saying it is logged. You get an email with the IP and approximate location, at most once per IP per day. It uses the Netlify function in `netlify/functions/visit.mjs`, so it only works when Netlify builds from your repository (the drag-and-drop method uploads `dist/` only, without the function). On other hosts the strip just stays hidden.

1. Make a free account at [resend.com](https://resend.com) with the email address that should receive the alerts, then create an API key (**API Keys → Create**, "Sending access").
2. In Netlify: **Site configuration → Environment variables → Add a variable**:
   - `RESEND_API_KEY` = the key (starts with `re_`). Never put it in the repository.
   - `VISIT_EMAIL_TO` = the address that gets the alerts.
   - Optional `VISIT_EMAIL_FROM`, once you have verified your own domain in Resend. Without it, mail comes from `onboarding@resend.dev`, which Resend only delivers to your own sign-up address.
3. **Deploys → Trigger deploy**. Open the site: the strip appears, and the first visit from each IP that day sends an email.

To try the strip locally with a fake visitor: `npm run build && MOCK_VISIT=1 npm start`.

Privacy: an IP address counts as personal data under laws such as India's DPDP Act and the EU's GDPR. The site tells visitors it is logged (monitor strip, boot line and a note in Contact); keep the emails only as long as you need them.

### Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → import your GitHub repository.
2. Framework preset: **Other**. Build command: `npm run build`. Output directory: `dist`.
3. **Deploy**.

### GitHub Pages

The repository includes a workflow that builds and publishes `dist/`.

1. In your repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Go to the **Actions** tab, choose **Deploy to GitHub Pages**, click **Run workflow**.
3. Your site appears at `https://<your-username>.github.io/<repository-name>/`.
4. To redeploy automatically on every push: **Settings → Secrets and variables → Actions → Variables → New repository variable**, name `PAGES`, value `on`.

### Replit

See [option C](#option-c-replit), step 6.

### Custom domain

All hosts above let you add your own domain (e.g. `yourname.in`) in their domain settings; follow the DNS records they show you.

---

## 6. Updating it later

1. Edit `profile.json` (add a project, a new job, a certificate).
2. Run `npm run build` and check it with `npm start`.
3. Redeploy: drag the new `dist/` to Netlify, or just commit and push if your host is connected to GitHub.

To pull design improvements from the original template into your fork: on GitHub, open your fork and click **Sync fork**. Your `profile.json` is yours; if Git reports a conflict there, keep your version.

---

## 7. Troubleshooting

| Problem | Fix |
| --- | --- |
| `node: command not found` | Install Node.js 18+ from nodejs.org, then open a new terminal. |
| `Unexpected token ... in JSON` | A missing comma or quote in `profile.json`. Paste it into jsonlint.com to find the line. |
| My old details still show | You edited the file but didn't rebuild. Run `npm run build` and redeploy `dist/`. Hard-refresh the browser (`Ctrl+Shift+R` / `Cmd+Shift+R`). |
| Someone else's name appears | Run `npm run fresh`, or search `profile.json` for the old name. |
| There's a SECRET.DSK I didn't make | Delete `secret.json` and rebuild. |
| `Port 3000 is already in use` | Run with another port: `PORT=4000 npm start` (macOS/Linux). |
| No sound | Sound is off until the visitor taps the startup screen or the speaker button. Browsers block sound before a tap. |
| Resume PDF won't download | It loads a PDF library from cdnjs; check your internet connection or ad blocker. Opening `dist/index.html` straight from disk works too. |
| Netlify shows "Page not found" | You dragged the whole project. Drag only the `dist` folder, or connect the repo so Netlify builds it. |
| Replit shows a blank page | Click **Run** (it builds first), and check the Shell for a JSON error. |

Still stuck? Ask your AI assistant: "Read INSTALL.md section 7 and help me fix: [paste the error]".
