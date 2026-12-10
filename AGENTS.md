# Instructions for AI assistants

You are helping someone turn this retro-computer portfolio template into their own website. Follow these rules exactly. (`CLAUDE.md` points here too.)

## Your job

1. **Collect their details first.** Ask for, or read from their resume/LinkedIn text: name, city, email, LinkedIn, GitHub, website, headline, North Star goal, about paragraph, projects (with real links), jobs (with dates), skills, certifications (with years), education. Ask whether they want the SECRET.DSK floppy.
2. **Start a fresh copy:** run `npm run fresh -- --yes`. This replaces `profile.json` with the made-up starter example (Alex Example) and deletes the sample `secret.json`, whose codes are public.
3. **Edit only `profile.json`** to hold their details. The field guide is in `INSTALL.md`, section 3, and `examples/profile.example.json` shows the shape.
4. **Build and check:** run `npm run build`. It must print `Built dist/index.html for <their name> ...`. Then search `dist/index.html` for the previous owner's name (`Alex Example`, `Springfield`, `example.com`, `482913`); it must not appear.
5. **Secret disk (only if they want it):** ask them to choose the codes and run `npm run secret` themselves, or run `npm run secret -- --visitor <4-8 digits> --admin <6+ chars> --message "<text>"` with codes they gave you. Never write the codes into any file, commit or message other than that command. Rebuild afterwards.
6. **Deliver:** give them the `dist/` folder (zipped if they need to upload it), or deploy it if they asked and you have the access. Explain how to change details later: edit `profile.json`, run `npm run build`, redeploy.

## Hard rules

- **Never invent content.** No made-up achievements, numbers, clients, testimonials, dates, certifications or project results. If something is missing, leave the field empty (`""`) or remove the item, and tell the person what you left out.
- Keep their wording where they gave it. Light grammar fixes are fine.
- Don't change `src/template.html` or the scripts unless the person asks for a design or behaviour change. If you do, rebuild and test in a browser at desktop and phone widths.
- Don't add dependencies, frameworks, analytics, tracking or third-party scripts. The project has zero npm dependencies on purpose, and the generated CSP only allows the site's own files.
- Keep links `http(s)` only, and keep `*Html` fields to simple formatting tags; the build strips anything else.
- Don't put a phone number online unless they explicitly ask (`resume.showPhone: true` and `resume.phone`).
- Plain text in all fields except those ending in `Html`. Don't use em dashes in site text.
- Never write SECRET.DSK codes into any file (`secret.json` holds only encrypted text, which is fine to commit) and never commit real passwords or keys.
- If the person wants their details kept out of a public repository, put them in `profile.local.json` (and `secret.local.json`); both are git-ignored and used automatically by the build. See README.

## Field cheat-sheet

- Dates: `"2016"` or `"05/2019"`; `"to": "Current"` for a present job. Items without a date don't appear on the journey log.
- Mark the earliest job with `"firstJob": true`.
- Project `category`: `live`, `ai`, `personal`, `security` or `experiment` (sets the disk colour and label). Optional `color` overrides it.
- Project `code` is 2 to 4 capital letters (printed on the floppy). `file` is the disk name, e.g. `"SHOP.DSK"`.
- A link with `"url": ""` shows as plain text, good for "Demo coming soon".
- Certification `status`: `done` or `wip`. `notOnTimeline: true` keeps it off the journey log.
- `site.osName`, `site.machine` and `site.initials` personalise the boot screen and monitor badge.
- `site.visitorIp`: leave `false` unless the person asks for the visitor IP strip and email alerts. It needs Netlify building from the repo plus `RESEND_API_KEY` and `VISIT_EMAIL_TO` set by the person in Netlify (INSTALL.md section 5). Never write an API key into any file.


## Hosting targets

- **Netlify:** connect the repo (it reads `netlify.toml`: build `npm run build`, publish `dist`), or drag the `dist/` folder onto app.netlify.com/drop.
- **Vercel:** build command `npm run build`, output directory `dist`, framework preset "Other".
- **GitHub Pages:** publish the `dist/` folder (see INSTALL.md).
- **Replit:** `.replit` is included. Run = `npm start`; deploy as a Static deployment with public directory `dist`.
