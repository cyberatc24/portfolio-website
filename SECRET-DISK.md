# SECRET.DSK: the locked floppy

The floppy box has one extra disk, **SECRET.DSK**. It is locked: a visitor needs a code to read the hidden message inside. You, the owner, have a second code that opens an admin panel where you change the message and both codes.

## Sample codes in this repository

This repository ships with a **sample** disk so you can try it straight after cloning. These codes are public, so **change them before you publish your own site**.

| Code | Value | What it does |
| --- | --- | --- |
| Visitor code | `482913` | Shows the hidden message. In the sample it is "hidden" on the page as a certificate ID, which is what the hint in `profile.json` (`secret.hint`) points to. |
| Admin (master) code | `AE-iMIw15aUE` | Opens the admin panel: edit the message, the badge and both codes. |

## Try it

1. `npm start` and open the address it prints.
2. Open the floppy box and insert **SECRET.DSK** (or type `disk secret` in the terminal).
3. Type `482913` and press Enter: the message unlocks.
4. Insert it again and type the admin code `AE-iMIw15aUE`: the admin panel opens.

Five wrong tries lock the disk for 30 seconds.

## Make it yours

**Option 1: one command (recommended).** Pick your own codes and run:

```bash
npm run secret -- --visitor 7392 --admin MyOwnAdmin42 --message "Thanks for finding this!" --badge "HIDDEN TRACK"
npm run build
```

Or just `npm run secret` and answer the questions. Visitor code: 4 to 8 digits (6 to 8 is harder to guess). Admin code: at least 6 characters, different from the visitor code. The badge is optional.

**Option 2: from the site.** Open the disk with the admin code, change the message or codes, press **Save changes**. The site shows a block of code: copy it, replace everything in `secret.json` with it, run `npm run build` and redeploy.

Then update the clue in `profile.json` (`secret.hint`) so visitors can find your new visitor code, for example a number that appears somewhere on your page.

## Good to know

- **Your codes are never stored.** `secret.json` holds only the message encrypted twice (AES-256-GCM, key from PBKDF2-SHA256 at 600,000 rounds), once per code. A code is checked by trying to decrypt, so the file is safe to commit.
- **Not a vault.** A short numeric visitor code can be guessed offline by someone determined. It is a fun easter egg: never put real secrets behind it.
- **Forgot the admin code?** Run `npm run secret` again to set new codes.
- **Remove the disk:** delete `secret.json` and rebuild. `npm run fresh` also deletes it.
- **Private copy:** if you keep your real details in `profile.local.json` (see README), the disk goes in `secret.local.json` instead, and both stay out of git.
