#!/usr/bin/env node
// Start your own copy: replaces profile.json with the starter example and removes the previous owner's secret disk.
// Usage: npm run fresh            (asks before overwriting)
//        npm run fresh -- --yes   (no question)
import { copyFileSync, existsSync, rmSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
if (!process.argv.includes('--yes')) {
  const rl = createInterface({ input: stdin, output: stdout });
  const a = (await rl.question('This replaces profile.json with the starter example and deletes secret.json. Continue? (y/N): ')).trim().toLowerCase();
  rl.close();
  if (a !== 'y' && a !== 'yes') { console.log('Nothing changed.'); process.exit(0); }
}
copyFileSync('examples/profile.example.json', 'profile.json');
if (existsSync('secret.json')) rmSync('secret.json');
console.log('Done. Now edit profile.json with your own details, then run: npm start');
console.log('Optional: npm run secret   (adds a password-protected SECRET.DSK floppy)');
