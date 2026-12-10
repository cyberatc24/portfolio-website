# Build your own retro computer portfolio (AMIT.OS style)

> **Easier route:** this repository is already a ready-to-use template. Clone it, put your details in `profile.json`, and run `npm run build`. See [INSTALL.md](INSTALL.md). Use the prompt below only if you want an AI to build a fresh site from scratch in this style.

Copy everything below the line into Claude (or another capable AI assistant), fill in **Part A** with your own details, and send it. The assistant builds the whole site as one self-contained `index.html` file that you can host anywhere, including Netlify.

Rules for filling it in:

- Replace every `[...]` with your real information. Delete any line you don't need.
- Only add things that are true. The prompt tells the assistant never to invent achievements, numbers, clients or dates, so anything you leave out stays out.
- Dates can be a year (`2016`) or a month and year (`05/2019`). If you don't know a date, leave it blank and that item simply won't appear on the timeline.

---

## PROMPT

Act as a senior creative frontend developer, interaction designer and sound designer. Build me an interactive personal portfolio website that looks and behaves like a real 1980s home computer sitting on a desk. Visitors boot the machine, insert project floppy disks into the drive, pull binders off a shelf to read my documents, and type commands into a working terminal.

Build it as **one self-contained `index.html` file**: all HTML, CSS and JavaScript inline, no framework, no build step, no images or files from other websites. The only external resources allowed are Google Fonts and one library from cdnjs (jsPDF, loaded only when someone downloads the resume). All sounds are generated in code with the Web Audio API. All artwork is drawn with HTML, CSS and inline SVG.

Use only the information I give in Part A. Never invent achievements, numbers, testimonials, clients, dates, certifications or project results. If something is missing, leave it out rather than making it up. Do not use em dashes anywhere in the site's text.

### PART A: MY DETAILS (filled in by me)

**Identity**
- Full name as it should appear on screen: [e.g. Alex Example]
- Short handle for the menu logo: [e.g. alex_example]
- Name for my operating system on the startup screen: [e.g. ALEX.OS / AlexOS]
- Machine model name on the monitor and computer: [e.g. AE-1985]
- City, country: [...]
- Email: [...]
- LinkedIn URL: [...]
- GitHub URL (optional): [...]
- Older personal website (optional): [...]

**Headline and story**
- Headline (one line, what I do and for whom): [e.g. I build cloud systems and AI tools that save people time at work.]
- Support line: [e.g. Cloud engineer learning to ship AI products. Two sites live, two AI tools in progress.]
- North Star (one sentence, written as if it already happened, with a date and a number): [e.g. By June 2027, I am a ... and I have shipped ...]
- About paragraph (3 to 5 sentences, in my own words): [...]
- Contact line: [e.g. Have a slow process that should be a tool? Let's talk.]
- Years of experience to show: [e.g. 8+ years]
- Sticky notes for the wall (2 to 4 short notes): [e.g. NORTH STAR: AI engineer by Dec 2027 / TODO: Ship the notes bot demo]

**Projects** (one block per project, as many as you have)
- Name: [...]
- 3-letter disk code: [e.g. NOTE]
- Category: [Personal product / AI project / Live application / Experiment / Cybersecurity]
- Status: [LIVE / IN PROGRESS / ACTIVE / PROTOTYPE / IN USE]
- Started (optional): [e.g. Oct 2026]
- One-line tagline: [...]
- What it is (1 to 2 sentences): [...]
- Problem it solves: [...]
- My part: [...]
- Built with: [comma separated list]
- What works today: [bullet list]
- Planned, not built yet: [bullet list]
- Links: [live site, demo, GitHub, or "Demo coming soon"]

**Work experience** (newest first)
- [Role], [Company, City], [MM/YYYY] to [MM/YYYY or Current]
  - [Result 1, with a real number if I have one]
  - [Result 2]
  - [Result 3]

**Skills** (group them)
- [Group name]: [skill, skill, skill]
- [Group name]: [skill, skill, skill]

**Certifications**
- [Certificate name], [Issuer], [Year], [Completed / In progress]

**Training and learning**
- [Topic or course], [Completed / In progress / Planned]

**Education**
- [Degree], [Institution], [Year]

**Resume**
- Paste my full resume text here, or attach the PDF: [...]
- Should the phone number be shown publicly? [Yes / No]

**Secret floppy disk**
- Visitor access code (4 to 8 digits; can be something findable on the page as a puzzle): [...]
- Admin code (at least 6 characters, never shown on the page): [...]
- Secret message: [...]
- Badge on the message (optional): [e.g. HIDDEN TRACK]
- Hint shown on the lock screen: [e.g. The code is hidden somewhere on this webpage. Find it yourself, then have a try.]

**Look**
- Keep the default retro palette (teal pegboard wall, cream and beige computer, burnt orange accent, mustard, mint shelves, near-black outlines and hard shadows)? [Yes / or describe changes]

### PART B: WHAT TO BUILD

**1. Visual identity**
- Retro 1980s computing with a warm, hand-drawn feel. Fonts: Space Mono for headings and labels, Inter for body text, VT323 for screen and system text, each with system-font fallbacks.
- Colours: teal pegboard wall with a dotted hole pattern and soft sunlight streaks; cream and beige plastic for the computer; near-black (#1E1913) 3px outlines; thick hard offset shadows (no blur); burnt orange (#D9622B) accent; mustard (#E7B044) highlights; mint-green (#9ED9A3) shelves.
- Use near-black on cream instead of pure black on white. Support a dark colour scheme with `light-dark()`.
- A retro pixel-arrow mouse cursor inside the desk scene.

**2. Startup (boot) screen**
- A full-screen black CRT with scanlines shows `[MACHINE] READY.` and "PRESS ANY KEY OR TAP TO START (sound on)". Pressing a key or tapping switches sound on (browsers only allow sound after a tap) and starts the boot. If nobody taps within 6 seconds it boots silently.
- The boot types lines one at a time: machine name, memory check, "LOADING NORTH STAR ... OK", "LOADING PROJECTS ..... N FOUND" (N counted from the project list, secret disk excluded), `> whoami`, my name in large type, `> cat headline.txt`, my headline, `> boot portfolio`.
- My name types more slowly with a teletype sound (heavy clack plus low thump per letter, then a carriage-return bell). Other lines use soft key ticks.
- A Skip button in the corner. Escape also skips. Visitors with reduced motion skip straight to the site.

**3. The desk scene (top of the page)**
- A full-width teal pegboard wall with my sticky notes pinned to it with red pins, a light desk top running the full width of the page, and three zones on the desk:
- **Left: a mint shelf.** On top: a flip calendar showing today's date, and a desk lamp that casts a soft warm glow. Inside, labelled DOCS: standing binders (Resume, Experience, Skills, Certs, Training, Contact), each a different colour with a vertical label and a ring hole. Below: a stack of books.
- **Centre: the computer.** A beige CRT monitor with a curved dark glass screen, a pixel cat sleeping on top, and a front bezel with the model name, vents and two round scroll knobs (up and down). A neck connects it to a system unit with the POWER button, a flickering disk activity light, a vent grill, and a floppy drive with a slot, a drive light, an "A: EMPTY" label and an EJECT button. In front: a full keyboard with real key labels, and a mouse.
- **Right: a mint shelf.** A plant on top. Inside, labelled DISKS: the flip-lid disk box (section 6). Below: two decorative disk boxes.

**4. The monitor**
- A 4:3 screen that keeps its shape inside the bezel at every width (squarer on narrow monitors). Scanlines, a soft corner reflection, dark vignette edges and a very gentle occasional flicker (none with reduced motion).
- Inside, a scrollable area with a chunky amber scrollbar: a prompt line, my name, the headline (the key phrase highlighted), the support line, an "Email me" button with the address shown as text, and a working terminal. A bobbing "scroll" hint hides once the visitor reaches the bottom. The bezel knobs scroll the screen.
- Switching between screens briefly dims the monitor, swaps the content, then restores brightness.
- **POWER button:** turning off collapses the picture to a bright line, then a dot, then black, with a thunk sound, and the green light goes dark. Turning on plays an 80s-style startup in my OS name: a BIOS line, `C:\> WIN` typed out, a blue screen with a classic window ("[OS NAME] 2.0", a computer icon, "(c) [year] [name]", a block progress bar), "Ready." with a chime, then a stepped wipe back to my screen. It must also work for reduced-motion visitors: the screen still visibly turns off and on.
- After a minute with no activity, a screensaver of flying stars and my bouncing initials takes over the screen. Any input brings the site back.

**5. Terminal**
- Visitors type commands and press Enter. Typing lights up the matching key on the desk keyboard.
- Commands: `help`, `whoami` (my name plus one line, with the teletype sound and bell), `northstar`, `projects`, `disk 1` to `disk N`, `eject`, `log`, `journey`, `about`, `resume`, `exp`, `skills`, `certifications`, `training`, `contact`, `download` (resume PDF), `date`, `sound`, `power`, `play` (journey tape), `print` (printer summary), `saver`, `dial`, `clear`, and a hidden `sudo hire [name]` that plays a fanfare and shows my email.
- Unknown commands get a friendly "command not found" message.

**6. Flip-lid disk box (projects)**
- A beige 80s disk box with a smoky see-through lid hinged at the back. It starts closed and swings open with a creak the first time it scrolls into view. Hovering the box tips the lid wider.
- One floppy disk per project stands upright in a single row, with coloured top tabs showing the 3-letter code. Disk colours by category: green for live applications, blue for AI projects, orange for personal products, red for cybersecurity. A grey "NEW" blank disk says "My next project goes here." The secret disk is black with a yellow and black hazard tab and a slow glow.
- Hovering a disk lifts it out of the box, and the label on the box front changes to the project name and status. Clicks pass through the box front, so the whole disk column is clickable.
- **Inserting:** the disk comes out of the box as a full-size floppy, lifts, swings toward the viewer, travels in an arc to the drive, lines up with the slot (the slot highlights), slides in and disappears with a clunk while the drive bumps. Its gap in the box stays empty. The monitor then shows INSERTING DISK... READING DIRECTORY... LOADING PROJECT DATA... PROJECT READY. with a block progress bar and a Cancel button, while the drive light blinks. Aim for 1 to 2 seconds of motion.
- **Project viewer** (a retro window on the monitor): coloured icon with the code, project name, status and category pills, tagline, then What it is, Problem, My part, Built with (tags), Works today, Planned (styled differently so it is clearly not built yet), and Links. Fields appear one by one with key ticks. Eject and Close buttons.
- **Ejecting:** the disk slides back out of the slot, flies back to its gap and settles with a small bounce.
- Only one disk at a time. Inserting a different disk ejects the current one first, then opens the new one. Rapid clicks are ignored while a disk is moving. Everything works by keyboard and touch, and has reduced-motion versions.

**7. Secret disk**
- Inserting it turns the drive light red and shows CLASSIFIED DISK DETECTED, CHECKING CLEARANCE..., ACCESS RESTRICTED with a reddish screen tint, then a lock screen with my hint and an "ENTER ACCESS CODE" box.
- The visitor code shows ACCESS GRANTED, CONFIDENTIAL MESSAGE UNLOCKED, my badge and my message typed out, with a green flash and a chime.
- The admin code opens a SECRET MESSAGE ADMIN PANEL: the current message, a badge field, the visitor code, an optional new admin code, Preview, Save, Cancel, the version and last-updated time, and previous messages with Restore.
- Any wrong code shows the same "ACCESS DENIED" with a shake. After 5 wrong tries, wait 30 seconds.
- **Security:** never put either code in the page. Store only salted SHA-256 hashes of both codes. Encrypt the message with AES-GCM using a key derived from the visitor code (PBKDF2, 150,000 iterations), plus a second copy encrypted with the admin code for the panel. Be honest in comments that a short numeric code can be guessed by someone technical, so this is a fun lock, not real security.
- On Save, show an "update code" (the new hashes and encrypted text as JSON) that I can send back to the assistant to bake into the page. If the host offers server-side storage writable only by the owner, save there too.

**8. Document binders**
- Hovering a binder lifts and tilts it and shows its name. Clicking makes it fly off the shelf to the centre of the screen, become an open ring binder, and swing its cover open.
- Desktop: a left panel (tab, title, file name, "Page X of Y", Download PDF, Print, Copy text, Close, and a clickable page list), metal rings in the middle, and a lined page on the right with Prev and Next. Phone: one column.
- Turning pages plays a page-flip animation and a paper sound. Arrow keys turn pages, and Escape closes.
- Closing swings the cover shut, flies the binder back to its slot, and it settles with a bounce.
- **Resume:** my full resume, split into pages by section, minus the phone number unless I said yes. **Experience:** one role per page. **Skills:** groups of tags. **Certs:** an index page grouped by category, then one framed certificate per page with a COMPLETED or IN PROGRESS stamp. **Training:** each topic with its status. **Contact:** email, LinkedIn, website, location.
- **Download PDF:** generate a clean A4 resume PDF in the browser with jsPDF from the resume text. Use the host's download feature if it has one, otherwise a normal file download. "Print" gives the same PDF with "open it to print".

**9. Desk accessories**
- **Keyboard:** full layout with real labels. The key a visitor presses on their real keyboard goes down on screen.
- **Mouse:** clicks and leans slightly toward the cursor.
- **Lamp:** click to switch on or off, warming or dimming the left shelf.
- **Calendar:** shows today's date. Clicking opens a JOURNEY.LOG window on the monitor with Career, Builder and Learning tabs, milestones with real dates only, and Prev and Next.
- **Plant:** sways now and then. Clicking makes it wiggle and say a short playful tip in a speech bubble.
- **Pixel cat:** sleeps with "z z". Hovering or tapping wakes it with a meow and a heart.

**10. Page sections below the desk**
- **Where I'm headed:** my North Star on a mustard band.
- **My work:** a card per project with a status tag, a small floppy, a 2 to 3 sentence description, a link, and "Insert disk" (clicking the card's floppy also inserts it).
- **Experience:** a dated timeline of cards with my top results, a Download resume button, and Open full resume.
- **Skills:** skill groups as cards with tags, plus certification badges.
- **Journey log:** a cassette tape ("SIDE A: JOURNEY LOG") with Rewind, Play and Stop and spinning reels. Below it, a vertical timeline in date order mixing my jobs (CAREER label) and certifications (CERTIFICATION label, yellow marker), ending with "Updated as I build." Play highlights each entry in turn with tape hiss.
- **About:** my initials in a circle, my paragraph, and a link to my older site. A "Print my summary" button runs a dot-matrix printer that prints my summary line by line on tractor-feed paper, with Copy text and Tear off.
- **Contact:** my contact line, an Email me button, and the address as text. Email buttons open a "Modem" window that dials (DTMF tones), shows CONNECTING... 2400 baud and CONNECTED, then offers Open mail app, Copy email and Close.
- **Top menu:** sticky, with my handle, links to each section, and a "sound: on/off" toggle.
- **Easter egg:** the arrow-key code ↑ ↑ ↓ ↓ ← → ← → flashes the screen, plays a fanfare and shows a short "CHEAT CODE ACCEPTED" note with my email.

**11. Sound**
- All sounds generated with Web Audio: key ticks, button clicks, thunk, hum, drive whirr and clunk, eject, paper rustles, page flips, chimes, modem, teletype, meow.
- Sound is off by default and remembered per browser. Tapping the start screen turns it on. Short and subtle, no background music.

**12. Mobile and accessibility**
- No horizontal scrolling at any width down to 320px. Phones keep the same scene: pinned notes in a row above the monitor, the computer full width on its own desk strip, the disk box on its own full-width row with wider disks, and the docs shelf scaled down and centred. The top menu fits in two short lines.
- Everything works without hover. Touch targets at least 44px where possible.
- Keyboard accessible, with visible focus outlines, labels on icon buttons, and Escape closing any window.
- Respect "reduce motion": no flicker, no flying animations, and every feature still works.
- Add a page description, social preview tags, and a retro favicon of the CRT monitor with a ">_" prompt: `favicon.svg`, a 32px PNG, a 180px `apple-touch-icon.png` and a 512px icon on the wall colour, plus a `site.webmanifest`.

**13. Delivery**
- One `index.html` that works when opened directly, on Netlify, and on any static host, plus the favicon files and web manifest. Also give me a `netlify.toml` with sensible security and cache headers, a `robots.txt`, and a short README explaining how to deploy, how to update projects, and how to bake a secret-message update code. Package everything as a zip ready to drag into Netlify.
- Before handing it over, test it on a wide desktop, a laptop and a 360px phone, with reduced motion on and off: boot, every disk in and out, the secret disk with both codes, every binder, the calendar, the terminal, and the resume download. Fix anything that breaks.
