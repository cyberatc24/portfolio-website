# Retro Computer Portfolio (AMIT.OS template)

An interactive personal portfolio that looks and works like a 1980s home computer on a desk. Visitors boot the machine, put project floppy disks into the drive, pull binders off the shelf to read your resume and certificates, and type commands into a working terminal.

**Live example:** the original site, [AMIT.OS by Amit T Chouhan](https://claude.ai/artifact/1arZR3yXEkBjMRNbjGAyaV).

You can make it yours **without writing any code**. Your details go in one file, `profile.json`. A small build script turns that file into a finished website in the `dist/` folder, which you can host anywhere for free.

```
profile.json  ──►  npm run build  ──►  dist/index.html  ──►  Netlify / Vercel / GitHub Pages / Replit
(your details)                         (your finished site)
```

## What's inside the site

- Startup screen with typed boot lines and a sound that plays your name (sound is off until the visitor turns it on)
- A flip-lid box of floppy disks, one per project; insert a disk to open the project page
- Binders on the shelf for Resume, Experience, Skills, Certificates, Training and Contact
- One-click resume PDF download, made from your details
- A working terminal: `help`, `whoami`, `projects`, `disk 2`, `contact`, and more
- A journey log on the wall calendar with your jobs, certificates and milestones
- Optional **SECRET.DSK**: a password-protected floppy with a hidden message that you can change from the site itself
- Monitor extras: a channel knob (amber, green or white screen), three screensavers after 30 seconds idle, and a crash screen for anyone who types `crash`
- Small touches: write-protect switch on the disk box, dial-up toast when opening a project link, typewriter ding in the terminal, a tear-off calendar, "Career Hits Vol. 1" mixtape label
- Optional visitor IP strip (Netlify only): shows visitors their IP and city on the boot screen and monitor, tells them it is logged, and emails you once per IP per day (free Resend account)
- Works on phones, supports keyboard navigation, and respects "reduce motion"
- One self-contained HTML file: no framework and no database. No tracking or paid services unless you turn on the visitor IP strip

## Quick start (5 minutes)

You need [Node.js](https://nodejs.org) version 18 or newer. Nothing else gets installed: the scripts use only what comes with Node.

```bash
git clone https://github.com/cyberatc24/portfolio-website.git my-portfolio
cd my-portfolio
npm run fresh      # swaps in a blank starter profile and removes the original owner's secret disk
# now open profile.json and replace the sample details with yours
npm start          # builds the site and opens a preview at http://localhost:3000
```

When it looks right, deploy the `dist/` folder (see [INSTALL.md](INSTALL.md#5-put-it-online)).

**Full step-by-step instructions for every setup** (Claude, ChatGPT, Replit, your own computer, Netlify, Vercel, GitHub Pages) are in **[INSTALL.md](INSTALL.md)**.

## Using it with an AI assistant

This repository is set up so any AI coding assistant can personalise it for you. Give it the repository link and this message:

> Clone https://github.com/cyberatc24/portfolio-website and follow AGENTS.md to make it my portfolio. Ask me for my details first. Here is my resume: [paste or attach it]

The rules the assistant follows are in [AGENTS.md](AGENTS.md): it edits only `profile.json`, never invents achievements, and checks the build before handing it back. INSTALL.md has the exact steps for [Claude](INSTALL.md#option-a-claude), [ChatGPT](INSTALL.md#option-b-chatgpt), and [Replit](INSTALL.md#option-c-replit).

## Commands

| Command | What it does |
| --- | --- |
| `npm run fresh` | Replace `profile.json` with the made-up starter (Alex Example) and delete `secret.json`. Run this once when you start your own copy. |
| `npm run build` | Build the finished site into `dist/` from `profile.json` (and `secret.json` if present). |
| `npm start` | Build, then preview at `http://localhost:3000` with production security headers (set `PORT` to change it; set `HOST=0.0.0.0` to allow other devices). |
| `npm run secret` | Set up or change the SECRET.DSK codes and message. Writes `secret.json`. |

## Files

| Path | What it is |
| --- | --- |
| `profile.json` | **All your content.** The only file most people ever edit. |
| `profile.json` sample | Ships with made-up details (Alex Example) so the site works straight after cloning. |
| `examples/profile.example.json` | A clean copy of the same sample, used by `npm run fresh`. |
| `SECRET-DISK.md` | How the locked SECRET.DSK floppy works, with the sample codes. |
| `secret.json` | Optional. The sample SECRET.DSK: salt and encrypted text only, no password hashes. Replace it with `npm run secret`, or delete it to remove the disk. |
| `src/template.html` | The site's design, layout, animation and sound code. Edit only if you want to change how it works. |
| `scripts/build.mjs` | Puts `profile.json` into the template and writes `dist/`. |
| `scripts/secret.mjs` | Creates `secret.json`. |
| `scripts/serve.mjs` | Tiny local preview server. |
| `scripts/start-fresh.mjs` | Used by `npm run fresh`. |
| `public/` | Favicon, app icons, `robots.txt`, self-hosted fonts (`fonts/`, OFL licence) and jsPDF (`vendor/`, MIT licence), copied into `dist/` on every build. |
| `dist/` | **The finished website.** Rebuilt every time; don't edit it by hand. |
| `netlify/functions/visit.mjs` | Optional visitor IP function for Netlify (used only when `site.visitorIp` is true). |
| `netlify.toml` | Netlify settings: build command and publish folder (security headers come from the generated `dist/_headers`). |
| `.replit` | Replit settings: run command and static deployment. |
| `PROMPT.md` | A single prompt to have an AI build a similar site from scratch instead of using this template. |

## Sample data

Everything you get when you clone this repository is **made up**: the person (Alex Example), projects, jobs, certificates, resume and the SECRET.DSK message. Run `npm start` to see the site working, then replace it all with your own details. The sample SECRET.DSK codes are public and listed in [SECRET-DISK.md](SECRET-DISK.md): change them before you publish.

## Keep your real details private (optional)

If your repository is public but you don't want your details in it, put them in **`profile.local.json`** instead of `profile.json` (and your disk in `secret.local.json`). Both are in `.gitignore`. When `profile.local.json` exists, `npm run build` and `npm run secret` use it automatically, so `profile.json` can stay as the public sample. Note that a host which builds from your repository (Netlify, Vercel) can't see ignored files: deploy the built `dist/` folder yourself, or build from a private copy of the repository.

## Editing your details

Open `profile.json` (or `profile.local.json`) in any text editor. Every section is explained in [INSTALL.md, step 3](INSTALL.md#3-put-in-your-own-details). The short version:

- Replace every value with your own true details. Delete projects, jobs or certificates you don't need; there is no minimum or maximum.
- Dates are `"2016"` or `"05/2019"`. Use `"Current"` for a job you're in now.
- Plain text only, except fields whose names end in `Html`.
- Leave a value as `""` to hide it.
- After every change, run `npm run build` (or `npm start`) again.

## Changing the look

- **Favicon and app icons:** replace the files in `public/` with your own (same file names and sizes).
- **Disk colours:** each project's colour comes from its `category` (`live`, `ai`, `personal`, `security`, `experiment`). Set `"color": "#4F9A5E"` on a project to override it.
- **Sticky notes:** up to four in `stickyNotes`; add `"color": "yellow"` or `"color": "blue"`.
- **Anything else** (layout, scene, sounds): edit `src/template.html`. Text in `{{double.braces}}` is filled in from `profile.json`.

## Security

The site is static (no server, no database, no logins), which removes most attack surface. On top of that:

- **No third-party requests.** Fonts and the PDF library (jsPDF 4.2.1, patched against all published jsPDF CVEs) are served from your own site. Nothing is tracked.
- **Strict security headers** are generated on every build into `dist/_headers` (used by Netlify and Cloudflare Pages): a Content Security Policy that only allows this site's files and the page's own script by its hash, plus HSTS, `X-Frame-Options: DENY` (no clickjacking), `nosniff`, a strict referrer policy, a locked-down Permissions-Policy and cross-origin isolation headers. `npm start` sends the same headers locally.
- **Safe content handling.** All text from `profile.json` is escaped. Links must be `http(s)`; anything else (for example `javascript:`) is dropped with a warning. Fields ending in `Html` only keep `<b> <strong> <i> <em> <u> <br>`.
- **Secret disk.** Codes are never stored. `secret.json` holds only AES-256-GCM encrypted text with keys from PBKDF2-SHA256 at 600,000 rounds; a code is checked by trying to decrypt, so there is no fast hash to crack. It keeps casual visitors out, but a short numeric code can still be guessed offline by someone determined: use 6 to 8 digits and never put real secrets behind it. The 30-second lockout after 5 wrong tries is a speed bump, not a guarantee.
- **`/.well-known/security.txt`** tells researchers how to report a problem (it uses your email).
- **Your data.** Your phone number is hidden by default (`resume.showPhone: false`). Anything in `profile.json` is public once pushed to a public repository.
- **Other hosts.** Vercel and GitHub Pages ignore `_headers`; the site works there, but add the same headers in your host's settings if you can (copy them from `dist/_headers`). If a host only accepts a single HTML file, build with `ASSETS=cdn npm run build`: fonts and jsPDF then load from pinned jsDelivr URLs, and the PDF library is checked with Subresource Integrity.

## Credits and licence

Designed and built by **Amit T Chouhan** ([cyberamit.in](https://cyberamit.in)) with Claude during the 100xEngineers 72-hour portfolio challenge. MIT licence: use it, change it, ship it. A link back is appreciated but not required.
