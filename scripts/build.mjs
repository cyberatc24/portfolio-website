#!/usr/bin/env node
// Builds dist/index.html (plus icons and hosting files) from src/template.html + profile.json (+ secret.json).
// Usage: node scripts/build.mjs [path/to/profile.json]
// Private copy: if profile.local.json exists it is used instead of profile.json, with secret.local.json for the disk.
// Both .local files are in .gitignore, so your real details can live next to the public sample without being committed.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, cpSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOCAL = join(ROOT, 'profile.local.json');
const profilePath = resolve(process.argv[2] || (existsSync(LOCAL) ? LOCAL : join(ROOT, 'profile.json')));
const P = JSON.parse(readFileSync(profilePath, 'utf8'));
const secretPath = join(dirname(profilePath), /\.local\.json$/.test(profilePath) ? 'secret.local.json' : 'secret.json');
const SECRET = existsSync(secretPath) ? JSON.parse(readFileSync(secretPath, 'utf8')) : null;
let T = readFileSync(join(ROOT, 'src', 'template.html'), 'utf8');
/* ---------- template parts (src/parts) ---------- */
const partsDir = join(ROOT, 'src', 'parts');
T = T.replace(/<!--@part ([\w.-]+)-->/g, (_, n) => readFileSync(join(partsDir, n + '.html'), 'utf8'))
     .replace(/\/\*@part ([\w.-]+)\*\//g, (_, n) => readFileSync(join(partsDir, n), 'utf8'));


/* ---------- third-party files: self-hosted by default; ASSETS=cdn uses pinned jsDelivr copies (for hosts that only allow one file) ---------- */
const CDN = process.env.ASSETS === 'cdn';
const PDF_FILE = 'vendor/jspdf-4.2.1.umd.min.js';
const PDF_LIB = { src: CDN ? 'https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js' : PDF_FILE, sri: 'sha384-' + createHash('sha384').update(readFileSync(join(ROOT, 'public', PDF_FILE))).digest('base64') };
const FONT_CDN = { 'space-mono': 'https://cdn.jsdelivr.net/npm/@fontsource/space-mono@5.3.0/files/', 'vt323': 'https://cdn.jsdelivr.net/npm/@fontsource/vt323@5.3.0/files/', 'inter': 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.3.0/files/' };
if (CDN) T = T.replace(/url\(fonts\/((space-mono|vt323|inter)-[\w-]+\.woff2)\)/g, (_, f, fam) => `url(${FONT_CDN[fam]}${f})`);
/* ---------- helpers ---------- */
// Security: only web links are allowed (no javascript:, data: or other schemes), and *Html fields may hold only simple formatting tags.
const warnings = [];
const safeUrl = (u, where) => { if (!u) return ''; try { const x = new URL(String(u).trim()); if (x.protocol === 'https:' || x.protocol === 'http:') return x.href; } catch {} warnings.push(`${where}: "${u}" is not an http(s) link, so it was left out`); return ''; };
const safeHtml = h => String(h ?? '').replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/&lt;(\/?)(b|strong|i|em|u|br)\s*\/?&gt;/gi, '<$1$2>');
{
  const me0 = P.person || (P.person = {});
  for (const k of ['website', 'linkedin', 'github']) me0[k] = safeUrl(me0[k], 'person.' + k);
  if (me0.email && !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(me0.email)) { warnings.push(`person.email "${me0.email}" does not look like an email address`); }
  for (const [i, pr] of (Array.isArray(P.projects) ? P.projects : []).entries()) for (const l of (Array.isArray(pr.links) ? pr.links : [])) l.url = safeUrl(l.url, `projects[${i}].links "${l.label}"`);
  for (const t of (Array.isArray(P.training) ? P.training : [])) if (t.textHtml) t.textHtml = safeHtml(t.textHtml);
}
const problems = [];
const need = (v, where) => { if (v === undefined || v === null || v === '') problems.push(where); return v ?? ''; };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arr = a => Array.isArray(a) ? a : [];
const host = u => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return u; } };
const hostPath = u => { try { const x = new URL(u); return x.host.replace(/^www\./, '') + x.pathname.replace(/\/$/, ''); } catch { return u; } };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const parseDate = d => { const m = String(d || '').match(/^(?:(\d{1,2})\/)?(\d{4})$/); return m ? { y: +m[2], m: m[1] ? +m[1] : 0 } : null; };
const niceDate = d => { const p = parseDate(d); return !p ? d : p.m ? `${MONTHS[p.m - 1]} ${p.y}` : `${p.y}`; };
const isoDate = d => { const p = parseDate(d); return !p ? '' : p.m ? `${p.y}-${String(p.m).padStart(2, '0')}` : `${p.y}`; };
const sortKey = d => { const p = parseDate(d); return p ? p.y * 100 + p.m : 0; };
const toLabel = to => /^(current|now|present)$/i.test(to || '') ? 'now' : to;
const CAT = { live: ['Live application', '#6BA56B'], ai: ['AI project', '#3E6E8E'], personal: ['Personal product', '#D9622B'], security: ['Cybersecurity', '#C8432E'], experiment: ['Experiment', '#E7B044'] };
const catOf = p => CAT[p.category] || CAT.experiment;
const colorOf = p => (/^#[0-9a-f]{3,8}$/i.test(p.color || '') ? p.color : catOf(p)[1]);
const tagClass = p => /LIVE/i.test(p.status) ? 'live' : /PROGRESS|PROTOTYPE|RESEARCH|EXPERIMENT/i.test(p.status) ? 'wip' : p.category === 'security' ? 'sec' : 'act';

need(P.person?.name, 'person.name'); need(P.person?.email, 'person.email'); need(P.hero?.headlineBefore, 'hero.headlineBefore'); need(P.northStar, 'northStar');
const S = P.site || {}, me = P.person || {}, H = P.hero || {};
const projects = arr(P.projects);
const nameUpper = me.name.toUpperCase();

/* ---------- generated blocks ---------- */
const blocks = {};
blocks.pins = arr(P.stickyNotes).slice(0, 4).map((n, i) => `<div class="note n${i + 1}"${n.color === 'yellow' ? ' style="background:#FFF3B0"' : n.color === 'blue' ? ' style="background:#D9F2FF"' : ''}><b>${esc(n.title)}</b>${esc(n.text)}</div>`).join('');
blocks.diskButtons = projects.map((p, i) => `<button class="rd" type="button" data-p="${i}" style="--dc:${esc(colorOf(p))};--i:${i}" aria-label="Insert disk: ${esc(p.name)}"><span class="nm"><b>${esc(p.name)}</b><span class="ds">${esc(p.short || p.tagline || '')}</span></span><span class="fd"><span class="fl">${esc(p.code)}</span></span></button>`).join('\n')
  + (SECRET ? `\n<button class="rd secret" type="button" data-p="${projects.length}" style="--dc:#E7B044;--i:${projects.length}" aria-label="Insert disk: SECRET.DSK"><span class="nm"><b>SECRET.DSK</b><span class="ds">Restricted. Access code required.</span></span><span class="fd"><span class="fl">SECRET</span></span></button>` : '')
  + `\n<button class="rd blank" type="button" data-b="1" style="--dc:#B8BEC2;--i:${projects.length + 1}" aria-label="Blank disk"><span class="nm"><b>Blank disk</b><span class="ds">My next project goes here.</span></span><span class="fd"><span class="fl">NEW</span></span></button>\n`;
blocks.workCards = projects.map((p, i) => {
  const link = arr(p.links).find(l => l.url);
  const go = link ? `<p class="go"><a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(host(link.url))} &rarr;</a></p>` : `<p class="go soon">${esc(p.cardLinkNote || arr(p.links)[0]?.label || 'Details inside the disk')}</p>`;
  return `<article class="box proj"><div class="top"><span class="tag ${tagClass(p)}">${esc(p.cardTag || p.status)}</span><div class="disk" style="--dc:${esc(colorOf(p))}" data-p="${i}" role="button" tabindex="0" aria-label="Insert ${esc(p.name)} disk"><span>${esc(p.code)}</span></div></div><h3>${esc(p.name)}</h3>\n<p>${esc(p.card || p.what)}</p>\n${go}<button class="ins" type="button" data-p="${i}">Insert disk &#9656;</button></article>`;
}).join('\n');
blocks.expTimeline = arr(P.experience).map(j => `<li class="box job"><span class="when">${esc(j.from)} to ${esc(toLabel(j.to))}</span><div><h3>${esc(j.role)}</h3><p class="co">${esc(j.company)}</p>${arr(j.highlights).length ? '<ul>' + j.highlights.map(h => `<li>${esc(h)}</li>`).join('') + '</ul>' : ''}</div></li>`).join('\n');
blocks.skillBoxes = arr(P.skills).filter(g => arr(g.featured).length).slice(0, 4).map(g => `<div class="box"><h3>${esc(g.group)}</h3><p class="chips">${g.featured.map(s => `<span>${esc(s)}</span>`).join('')}</p></div>`).join('\n');
blocks.certStrip = arr(P.certifications).filter(c => c.short && c.status === 'done').map(c => `<span>${esc(c.short)}</span>`).join('');

// journey timeline (page + terminal `log`)
const timeline = [];
arr(P.experience).forEach(j => { if (parseDate(j.from)) timeline.push({ d: j.from, kind: 'job', text: j.firstJob ? `Started my career as ${j.role} at ${j.company}.` : `${j.role} at ${j.company}.` }); });
arr(P.certifications).forEach(c => { if (c.year && !c.notOnTimeline && c.status === 'done') timeline.push({ d: c.year, kind: 'cert', text: `Earned ${c.journeyName || c.name}.` }); });
timeline.sort((a, b) => sortKey(a.d) - sortKey(b.d));
blocks.journey = timeline.map(t => `<li class="lg-${t.kind}"><time datetime="${isoDate(t.d)}">${esc(niceDate(t.d))}</time><span class="lk">${t.kind === 'cert' ? 'CERTIFICATION' : 'CAREER'}</span><p>${esc(t.text)}</p></li>`).join('\n');

// documents (binders)
const resumeContact = [me.location && `<span>${esc(me.location)}</span>`, P.resume?.showPhone && P.resume?.phone && `<span>${esc(P.resume.phone)}</span>`, `<a href="mailto:${esc(me.email)}">${esc(me.email)}</a>`, me.website && `<a href="${esc(me.website)}" target="_blank" rel="noopener">${esc(host(me.website))}</a>`, me.linkedin && `<a href="${esc(me.linkedin)}" target="_blank" rel="noopener">${esc(hostPath(me.linkedin))}</a>`, me.github && `<a href="${esc(me.github)}" target="_blank" rel="noopener">${esc(hostPath(me.github))}</a>`].filter(Boolean).join('');
const R = P.resume || {};
const eduHtml = arr(P.education).map(e => `<p><b>${esc(e.degree)}</b>, ${esc(e.year)}<br>${esc(e.institution)}</p>`).join('\n');
blocks.docs = `<div class="doctxt" data-doc="resume">
<h2>${esc(me.name)}</h2>
<p class="role">${esc(R.roleLine || '')}</p>
<p class="cl">${resumeContact}</p>
${R.summary ? `<h3>PROFESSIONAL SUMMARY</h3>\n<p>${esc(R.summary)}</p>` : ''}
${arr(R.skills).length ? `<h3>SKILLS</h3>\n<dl>\n${R.skills.map(s => `<dt>${esc(s.group)}</dt><dd>${esc(s.text)}</dd>`).join('\n')}\n</dl>` : ''}
<h3>WORK HISTORY</h3>
${arr(P.experience).map(j => `<h4>${esc(j.role)}</h4>\n<p class="meta">${esc(j.company)} · ${esc(j.from)} to ${esc(j.to)}</p>\n<ul>\n${arr(j.resume || j.summary).map(b => `<li>${esc(b)}</li>`).join('\n')}\n</ul>`).join('\n')}
${eduHtml ? `<h3>EDUCATION</h3>\n${eduHtml}` : ''}
<h3>CERTIFICATIONS</h3>
<ul>
${(arr(R.certifications).length ? R.certifications : arr(P.certifications).map(c => c.status === 'done' ? c.name : 'In progress: ' + c.name)).map(c => `<li>${esc(c)}</li>`).join('\n')}
</ul>
${R.languages ? `<h3>LANGUAGES</h3>\n<p>${esc(R.languages)}</p>` : ''}
</div>
<div class="doctxt" data-doc="exp">
<h2>Experience</h2>
<p class="role">${esc(P.yearsLabel || 'EXPERIENCE.DOC')}</p>
${arr(P.experience).map(j => `<h4>${esc(j.role)}</h4>\n<p class="meta">${esc(j.company)} · ${esc(j.from)} to ${esc(j.to)}</p>\n<ul>${arr(j.summary || j.highlights).map(b => `<li>${esc(b)}</li>`).join('')}</ul>`).join('\n')}
</div>
<div class="doctxt" data-doc="skills">
<h2>Skills</h2>
<p class="role">SKILLS.TXT</p>
${arr(P.skills).map(g => `<div class="grp"><b>${esc(g.group)}</b><p class="chips">${arr(g.all || g.featured).map(s => `<span>${esc(s)}</span>`).join('')}</p></div>`).join('\n')}
</div>
<div class="doctxt" data-doc="certs">
<h2>Certifications</h2>
<p class="role">CERTS.TXT</p>
<ul>
${arr(P.certifications).map(c => `<li>${c.status === 'done' ? '' : 'In progress: '}${esc(c.name)}${[c.credentialId, c.year].filter(Boolean).length ? ` (${esc([c.credentialId, c.year].filter(Boolean).join(', '))})` : ''}</li>`).join('\n')}
</ul>
${eduHtml ? `<h3>EDUCATION</h3>\n${eduHtml}` : ''}
</div>
<div class="doctxt" data-doc="contact">
<h2>${esc(me.name)}</h2>
<p class="role">CONTACT CARD</p>
<dl>
<dt>Email</dt><dd><a href="mailto:${esc(me.email)}">${esc(me.email)}</a></dd>
${me.website ? `<dt>Website</dt><dd><a href="${esc(me.website)}" target="_blank" rel="noopener">${esc(host(me.website))}</a></dd>` : ''}
${me.linkedin ? `<dt>LinkedIn</dt><dd><a href="${esc(me.linkedin)}" target="_blank" rel="noopener">${esc(host(me.linkedin).replace(/^[a-z]{2}\./, ''))}${esc(new URL(me.linkedin).pathname.replace(/\/$/, ''))}</a></dd>` : ''}
${me.github ? `<dt>GitHub</dt><dd><a href="${esc(me.github)}" target="_blank" rel="noopener">${esc(host(me.github))}${esc(new URL(me.github).pathname.replace(/\/$/, ''))}</a></dd>` : ''}
${me.location ? `<dt>Based in</dt><dd>${esc(me.location)}</dd>` : ''}
${me.languages ? `<dt>Languages</dt><dd>${esc(me.languages)}</dd>` : ''}
</dl>
</div>
<div class="doctxt" data-doc="training">
<h2>Training and learning</h2>
<p class="role">TRAINING.TXT</p>
${arr(P.training).map(t => `<h3>${esc(t.topic).toUpperCase()}</h3>\n<p>${t.textHtml || esc(t.text || '')}</p>`).join('\n')}
</div>
`;

/* ---------- data handed to the page script ---------- */
const D = projects.map(p => ({ code: p.code, f: p.file || (p.code + '.DSK'), c: colorOf(p), cat: catOf(p)[0], n: p.name, t: p.tagline || '', short: p.short || '', status: p.status || '', since: p.since || '', desc: p.what || '', problem: p.problem || '', contrib: p.myPart || '', tech: arr(p.tech), built: arr(p.worksToday), builtLabel: p.worksTodayLabel || '', planned: arr(p.planned), plannedLabel: p.plannedLabel || '', links: arr(p.links).map(l => [l.label, l.url || null]) }));
const learning = [...arr(P.education).map(e => [e.year, e.degree.split(':')[0].replace(/Bachelor of Engineering/i, 'B.E.') + (e.degree.includes(':') ? ' in' + e.degree.split(':')[1] : ''), e.institution]),
  ...arr(P.certifications).filter(c => c.year && c.status === 'done').sort((a, b) => sortKey(a.year) - sortKey(b.year)).map(c => [c.year, c.short || c.name, c.issuer && !/progress/i.test(c.issuer) ? c.issuer.split(' · ').pop() : 'Completed']),
  ...arr(P.learningNow).map(x => [x.when, x.title, x.note])];
const DATA = {
  name: me.name, email: me.email, website: me.website || '', websiteLabel: me.website ? host(me.website) : '', machine: S.machine || 'AC-1986', visitorIp: S.visitorIp === true, os: S.osName || 'MyOS',
  headline: [H.headlineBefore, H.headlineHighlight, H.headlineAfter].filter(Boolean).join(' '), whoami: me.name + (H.whoamiLine ? '. ' + H.whoamiLine : ''),
  northStar: P.northStar, about: P.about || '', contactLine: P.contactLine || '', projects: D, secretHint: P.secret?.hint || 'HINT: The code is hidden somewhere on this webpage.',
  journey: { Career: arr(P.experience).slice().reverse().map(j => [j.from, j.role, j.company]), Builder: arr(P.builderJourney).map(x => [x.when, x.title, x.note]), Learning: learning },
  certs: arr(P.certifications).map(c => [c.category, c.name, c.year && !String(c.issuer).includes(c.year) ? `${c.issuer} · ${c.year}` : c.issuer, c.status === 'done' ? 'done' : 'wip']),
  log: timeline.map(t => [niceDate(t.d), t.text]),
  printer: [nameUpper, '='.repeat(Math.min(32, Math.max(12, nameUpper.length + 8))), [H.headlineBefore, H.headlineHighlight, H.headlineAfter].filter(Boolean).join(' '), '', "WHERE I'M HEADED", P.northStar, '', 'WORK', ...projects.flatMap(p => { const l = arr(p.links).find(x => x.url); return [`* ${p.name} [${p.status}]`, ...(l ? ['  ' + host(l.url)] : [])]; }), '', 'CONTACT', me.email, ...(me.website ? [host(me.website)] : [])],
  plantTips: arr(P.plantTips).length ? P.plantTips : ['Psst. Try the floppy disk box.', 'Type help on the screen.'],
  pdfName: me.name.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '') + '_Resume.pdf',
  secretEnabled: !!SECRET,
  pdfLib: PDF_LIB
};

/* ---------- token replacement ---------- */
const V = {
  'site.title': S.title || me.name, 'site.description': S.description || '', 'site.shareDescription': S.shareDescription || S.description || '',
  'site.machine': S.machine || 'AC-1986', 'site.osName': S.osName || 'MyOS', 'site.promptUser': S.promptUser || (S.handleFirst || 'me').toLowerCase(),
  'site.handleFirst': S.handleFirst || me.name.split(' ')[0].toLowerCase(), 'site.handleLast': S.handleLast || me.name.split(' ').slice(-1)[0].toLowerCase(),
  'site.initials': S.initials || me.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(), 'site.copyrightYear': S.copyrightYear || String(new Date().getFullYear()),
  'site.diskBoxLabel': S.diskBoxLabel || 'DISK FILE 80',
  'person.name': me.name, 'person.email': me.email,
  'hero.headlineBefore': H.headlineBefore || '', 'hero.headlineHighlight': H.headlineHighlight || '', 'hero.headlineAfter': H.headlineAfter || '', 'hero.support': H.support || '',
  northStar: P.northStar, contactLine: P.contactLine || '', experienceIntro: P.experienceIntro || '',
  about: P.about || ''
};
T = T.replace(/\{\{\{(\w+)\}\}\}/g, (_, k) => { if (!(k in blocks)) throw new Error('Unknown block ' + k); return blocks[k]; });
T = T.replace(/\{\{([\w.]+)\}\}/g, (_, k) => { if (!(k in V)) throw new Error('Unknown field ' + k); return esc(V[k]); });
T = T.replace('{{#olderSite}}', () => me.website ? ` My earlier work is at <a href="${esc(me.website)}" target="_blank" rel="noopener">${esc(P.aboutOlderSiteLabel || host(me.website))}</a>.` : '');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
T = T.replace('/*@PROFILE@*/null', () => json(DATA));
T = T.replace('/*@BAKED@*/null', () => (SECRET ? json(SECRET) : 'null'));
const left = T.match(/\{\{[^}]+\}\}|\/\*@[A-Z]+@\*\//g);
if (left) throw new Error('Unfilled placeholders: ' + left.join(', '));
if (problems.length) { console.error('Missing required fields in profile.json: ' + problems.join(', ')); process.exit(1); }

/* ---------- write dist ---------- */
const OUT = join(ROOT, 'dist');
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'index.html'), T);
// Copy everything in public/ (icons, fonts, vendor/jsPDF, robots.txt, .well-known) into dist/.
cpSync(join(ROOT, 'public'), OUT, { recursive: true });
if (existsSync(join(OUT, 'netlify.toml'))) rmSync(join(OUT, 'netlify.toml'));
const manifest = { name: S.title || me.name, short_name: (S.osName || me.name).slice(0, 12), icons: [{ src: 'favicon.svg', type: 'image/svg+xml', sizes: 'any' }, { src: 'apple-touch-icon.png', type: 'image/png', sizes: '180x180' }, { src: 'icon-512.png', type: 'image/png', sizes: '512x512' }], start_url: './', display: 'standalone', background_color: '#F3E9D2', theme_color: '#5DB8BB' };
writeFileSync(join(OUT, 'site.webmanifest'), JSON.stringify(manifest));
// Security headers for Netlify (dist/_headers). The CSP allows only this site's own files plus the one inline script, by its hash.
const scripts = [...T.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
const CSP = ["default-src 'self'", `script-src 'self' ${scripts.join(' ')}`, "style-src 'self' 'unsafe-inline'", "font-src 'self'", "img-src 'self' data: blob:", "connect-src 'self'", "media-src 'self' blob:", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'", 'upgrade-insecure-requests'].join('; ');
const HEADERS = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none'
};
writeFileSync(join(OUT, '_headers'), ['/*', ...Object.entries(HEADERS).map(([k, v]) => `  ${k}: ${v}`), '', '/index.html', '  Cache-Control: public, max-age=0, must-revalidate', '', '/fonts/*', '  Cache-Control: public, max-age=31536000, immutable', '', '/vendor/*', '  Cache-Control: public, max-age=31536000, immutable', ''].join('\n'));
mkdirSync(join(OUT, '.well-known'), { recursive: true });
writeFileSync(join(OUT, '.well-known', 'security.txt'), `Contact: mailto:${me.email}\nExpires: ${new Date(Date.now() + 365 * 864e5).toISOString().replace(/\.\d+Z$/, 'Z')}\nPreferred-Languages: en\n`);
writeFileSync(join(OUT, '.nojekyll'), '');
for (const w of warnings) console.warn('Warning: ' + w);
console.log(`Built dist/index.html for ${me.name}: ${projects.length} projects, ${arr(P.experience).length} jobs, ${arr(P.certifications).length} certifications, secret disk ${SECRET ? 'on' : 'off (run: npm run secret)'}.`);
