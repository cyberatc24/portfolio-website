#!/usr/bin/env node
// Sets up the SECRET.DSK floppy. Writes secret.json with ONLY encrypted text (AES-256-GCM, key from PBKDF2-SHA256, 600,000 rounds).
// No password hashes are stored: a code is checked by trying to decrypt, which is deliberately slow to guess.
// The codes themselves are never saved anywhere. Re-run any time to change codes or the message.
//
// Usage (interactive):   npm run secret
// Usage (one line):      npm run secret -- --visitor 1234 --admin MyAdmin99 --message "Your message" --badge "OPTIONAL BADGE"
// Turn the disk off:     delete secret.json and rebuild.
import { webcrypto as C } from 'node:crypto';
import { writeFileSync, existsSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => (v.startsWith('--') ? [...a, [v.slice(2), all[i + 1]]] : a), []));
const rl = createInterface({ input: stdin, output: stdout });
const ask = async (q, def = '') => (args[q.key] ?? (await rl.question(q.text + (def ? ` [${def}]` : '') + ': ')).trim()) || def;

const visitor = await ask({ key: 'visitor', text: 'Visitor access code (4 to 8 digits)' });
const admin = await ask({ key: 'admin', text: 'Admin code (at least 6 characters, different from the visitor code)' });
const msg = await ask({ key: 'message', text: 'Secret message' });
const badge = await ask({ key: 'badge', text: 'Badge text (optional, press Enter to skip)' });
rl.close();
if (!/^\d{4,8}$/.test(visitor)) { console.error('Visitor code must be 4 to 8 digits.'); process.exit(1); }
if (admin.length < 6) { console.error('Admin code needs at least 6 characters.'); process.exit(1); }
if (admin === visitor) { console.error('Visitor and admin codes must be different.'); process.exit(1); }
if (!msg) { console.error('The message cannot be empty.'); process.exit(1); }

const IT = 600000;
const te = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const b64 = b => Buffer.from(new Uint8Array(b)).toString('base64');
async function key(code, salt) { const base = await C.subtle.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveKey']); return C.subtle.deriveKey({ name: 'PBKDF2', salt: te.encode(salt), iterations: IT, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
async function seal(obj, code, salt) { const iv = C.getRandomValues(new Uint8Array(12)); const ct = await C.subtle.encrypt({ name: 'AES-GCM', iv }, await key(code, salt), te.encode(JSON.stringify(obj))); return { iv: b64(iv), ct: b64(ct) }; }

// With a private profile.local.json, the disk goes to secret.local.json (also git-ignored).
const OUT = existsSync('profile.local.json') ? 'secret.local.json' : 'secret.json';
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null;
const salt = hex(C.getRandomValues(new Uint8Array(16)));
const payload = { msg, badge };
const cfg = { v: 2, it: IT, ver: (prev?.ver || 0) + 1, ts: new Date().toISOString(), salt, vbox: await seal(payload, visitor, salt), mbox: await seal(payload, admin, salt), hist: [] };
writeFileSync(OUT, JSON.stringify(cfg, null, 2));
console.log('Saved ' + OUT + ' (version ' + cfg.ver + '). Your codes are NOT stored. Now run: npm run build');
if (visitor.length < 6) console.log('Tip: a longer visitor code (6 to 8 digits) is much harder to guess.');
