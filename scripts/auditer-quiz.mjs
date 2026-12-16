// Contrôle des banques de questions selon le skill « quiz » (réservoir, longueurs, Vrai/Faux).
// Usage : node scripts/auditer-quiz.mjs [cours…]   (sans argument : tous les cours qui ont revision/)
// Les questions générées sont tirées 20 fois chacune.
import fs from 'node:fs';
import path from 'node:path';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';

const RACINE = pathToFileURL(path.resolve('src') + '/').href;
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(s, c, next) {
  if (s.startsWith('~/')) s = ${JSON.stringify(RACINE)} + s.slice(2);
  if ((s.startsWith('.') || s.startsWith('file:')) && !/\\.[cm]?[jt]s$/.test(s)) {
    try { return await next(s + '.ts', c); } catch {}
  }
  return next(s, c);
}`));

const {auditerQuestion, auditerQuestions, creerAlea} = await import(RACINE + 'lib/revision.ts');
const DOSSIER = 'src/content/cours';
const cours = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(DOSSIER).filter((c) => fs.existsSync(path.join(DOSSIER, c, 'revision')));
let total = 0;
for (const c of cours) {
    for (const f of ['donnees.ts', 'comprehension.ts', 'generateurs.ts']) {
        const fichier = path.resolve(DOSSIER, c, 'revision', f);
        if (!fs.existsSync(fichier)) continue;
        const m = await import(pathToFileURL(fichier).href);
        const pbs = [];
        if (f === 'generateurs.ts') {
            for (const [nom, g] of Object.entries(m.generateurs ?? {})) {
                const vus = new Set();
                for (let i = 0; i < 20; i++) for (const p of auditerQuestion(g(creerAlea(i + 1)))) vus.add(p.replace(/\d+\/\d+/, 'n/m'));
                for (const p of vus) pbs.push(`générateur ${nom} : ${p}`);
            }
        } else {
            const qs = m.questions ?? [];
            const parTheme = Map.groupBy(qs, (q) => q.theme ?? '');
            for (const [theme, liste] of parTheme) for (const p of auditerQuestions(liste)) pbs.push(`[${theme}] ${p}`);
        }
        if (pbs.length) console.log(`\n${c}/revision/${f} : ${pbs.length} problème(s)\n  ` + pbs.join('\n  '));
        total += pbs.length;
    }
}
console.log(total ? `\n${total} problème(s).` : 'Aucun problème.');
process.exitCode = total ? 1 : 0;
