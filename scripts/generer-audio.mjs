// Génère (ou met à jour) la version audio des chapitres : public/audio/<cours>/<chapitre>.mp3
// Lancé par « npm run audio » (build du site, puis ce script). Voix Microsoft Edge (edge-tts) via msedge-tts.
//
// Le texte lu est celui des pages construites (dist/) : exactement le contenu publié, rien n'est réécrit
// (seule l'annonce « Chapitre N. Titre. » est ajoutée). Figures, animations, boutons et composants
// interactifs (quiz, flashcards…) sont ignorés.
//
// Seuls les chapitres dont le texte a changé sont régénérés : une empreinte du texte lu est gardée
// dans <chapitre>.sha1 à côté du MP3. Les pistes de chapitres supprimés ou renommés sont effacées.
//
// Usage :
//   npm run audio                              cours qui ont déjà un dossier public/audio/<cours>/
//   npm run audio -- probabilites              ajouter (ou mettre à jour) un cours précis
//   npm run audio -- reseaux --chapitre le-protocole-ipv4 --force
//   npm run audio -- --apercu                  afficher le texte lu, sans rien générer
// Nécessite un accès Internet à speech.platform.bing.com.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {HTMLElement, TextNode, parse} from 'node-html-parser';
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';

const VOIX_DEFAUT = 'fr-FR-HenriNeural';
const DIST = 'dist/cours';
const CONTENU = 'src/content/cours';
const SORTIE = 'public/audio';
const LISTE = 'src/lib/pistes-audio.json'; // lue par la page chapitre pour afficher le lecteur
const MIN_CARACTERES = 1500; // en dessous : chapitre surtout interactif, pas de piste
// chapitres faits d'outils interactifs (listes à cocher, flashcards, examen blanc) : rien d'utile à écouter
const EXCLUS = new Set(['reseaux/revision-entrainement']);
const TAILLE_BLOC = 2500; // caractères par requête au service (il refuse les textes trop longs)

const A_RETIRER = 'svg, figure, button, script, style, audio, .no-print, [data-pagefind-ignore], [data-animation], .katex-html';
const BLOCS = new Set(['p', 'li', 'h2', 'h3', 'h4', 'tr', 'pre', 'blockquote', 'summary', 'dt', 'dd']);

/** Rend une formule KaTeX prononçable sans en changer le sens. */
function formule(latex) {
    let t = latex;
    for (const [a, b] of [['\\times', ' fois '], ['\\cdot', ' fois '], ['\\leq', ' inférieur ou égal à '],
        ['\\geq', ' supérieur ou égal à '], ['\\neq', ' différent de '], ['\\to', ' vers '],
        ['\\rightarrow', ' donne '], ['\\%', ' pour cent'], ['{,}', ','], ['\\,', ' ']]) {
        t = t.split(a).join(b);
    }
    t = t.replace(/\\(text|mathrm|mathbf|operatorname)\{([^}]*)\}/g, '$2');
    t = t.replace(/\^\{?([^}\s]+)\}?/g, ' puissance $1 ');
    t = t.replace(/_\{?([^}\s]+)\}?/g, ' $1 ');
    t = t.replace(/\\[a-zA-Z]+/g, ' ');
    t = t.replace(/[{}]/g, '').replace(/=/g, ' égal ');
    return t.replace(/\s+/g, ' ').trim();
}

/** Texte d'un nœud, morceaux séparés par des espaces (évite « mot1mot2 » entre deux balises). */
function texte(noeud) {
    if (noeud instanceof TextNode) return noeud.text;
    return noeud.childNodes.map(texte).join(' ');
}

const contientBloc = (el) => el.querySelectorAll('*').some((e) => BLOCS.has(e.tagName?.toLowerCase()));

function texteChapitre(html) {
    const racine = parse(html, {blockTextElements: {script: true, style: true}});
    const titre = texte(racine.querySelector('h1')).replace(/\s+/g, ' ').trim();
    const prose = racine.querySelector('.prose-cours');
    for (const k of prose.querySelectorAll('.katex')) {
        const ann = k.querySelector('annotation');
        k.replaceWith(new TextNode(ann ? ` ${formule(ann.text)} ` : ' ', k.parentNode));
    }
    for (const el of prose.querySelectorAll(A_RETIRER)) el.remove();
    for (const td of prose.querySelectorAll('td, th')) td.appendChild(new TextNode(', ', td));
    for (const br of prose.querySelectorAll('br')) br.replaceWith(new TextNode('. ', br.parentNode));

    const morceaux = [];
    for (const el of prose.querySelectorAll('*')) {
        const nom = el.tagName?.toLowerCase();
        if (!BLOCS.has(nom) || contientBloc(el)) continue; // blocs « feuilles » seulement : pas de doublons
        let t = texte(el).replace(/\s+/g, ' ').trim().replace(/[,\s]+$/, '');
        if (!t) continue;
        if (!/[.!?:;…]$/.test(t)) t += '.';
        if (['h2', 'h3', 'h4'].includes(nom)) t = `\n${t}\n`;
        // tableaux dupliqués pour le mobile : une seule lecture
        if (morceaux.at(-1) !== t) morceaux.push(t);
    }
    return {titre, corps: morceaux.join('\n')};
}

/** Découpe le texte en blocs de taille raisonnable, aux fins de paragraphe (sinon de phrase).
 *  Les retours à la ligne sont conservés : la voix marque une pause entre paragraphes et après les titres. */
function decouper(t) {
    const morceaux = t.split('\n').flatMap((ligne) =>
        ligne.length > TAILLE_BLOC ? ligne.split(/(?<=[.!?…:;])\s+/) : [ligne]);
    const blocs = [];
    let courant = '';
    for (const m of morceaux) {
        if (courant && courant.length + m.length + 1 > TAILLE_BLOC) {
            blocs.push(courant);
            courant = '';
        }
        courant += (courant ? '\n' : '') + m;
    }
    if (courant.trim()) blocs.push(courant);
    return blocs;
}

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function synthetiser(t, voix) {
    const morceaux = [];
    for (const bloc of decouper(t)) {
        for (let essai = 1; ; essai++) {
            const tts = new MsEdgeTTS();
            try {
                await tts.setMetadata(voix, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
                const {audioStream} = tts.toStream(xml(bloc));
                const donnees = [];
                for await (const d of audioStream) donnees.push(d);
                if (!donnees.length) throw new Error('réponse vide du service');
                morceaux.push(Buffer.concat(donnees));
                break;
            } catch (e) {
                if (essai >= 3) throw e;
                console.warn(`    essai ${essai}/3 raté (${e.message ?? e}), nouvel essai…`);
                await new Promise((r) => setTimeout(r, 5000 * essai));
            } finally {
                tts.close();
            }
        }
    }
    return Buffer.concat(morceaux); // des trames MP3 mises bout à bout forment un MP3 valide
}

const {values: options, positionals} = parseArgs({
    allowPositionals: true,
    options: {
        chapitre: {type: 'string'},
        voix: {type: 'string', default: VOIX_DEFAUT},
        force: {type: 'boolean', default: false},
        apercu: {type: 'boolean', default: false},
    },
});

if (!fs.existsSync(DIST)) {
    console.error('dist/ absent : lancer « npm run audio » (qui construit le site) plutôt que ce script seul.');
    process.exit(1);
}
const coursDemandes = positionals.length
    ? positionals
    : fs.existsSync(SORTIE) ? fs.readdirSync(SORTIE).filter((d) => fs.statSync(path.join(SORTIE, d)).isDirectory()) : [];
if (!coursDemandes.length) {
    console.error('Aucun cours à traiter. Exemple : npm run audio -- reseaux');
    process.exit(1);
}

let erreurs = 0;
for (const cours of coursDemandes) {
    if (!fs.existsSync(path.join(DIST, cours))) {
        console.error(`✗ cours inconnu : ${cours}`);
        erreurs++;
        continue;
    }
    console.log(`\n${cours}`);
    // numéro de chapitre = rang du fichier NN-titre.mdx
    const fichiers = fs.readdirSync(path.join(CONTENU, cours)).filter((f) => /^\d\d-.*\.mdx$/.test(f)).sort();
    const ordre = new Map(fichiers.map((f, i) => [f.slice(3, -4), i + 1]));
    const attendus = new Set();

    for (const slug of ordre.keys()) {
        const page = path.join(DIST, cours, slug, 'index.html');
        if (!fs.existsSync(page)) continue; // brouillon non publié
        const {titre, corps} = texteChapitre(fs.readFileSync(page, 'utf8'));
        if (corps.length < MIN_CARACTERES || EXCLUS.has(`${cours}/${slug}`)) {
            console.log(`  -  ${slug} : chapitre surtout interactif, pas de piste`);
            continue;
        }
        attendus.add(slug);
        if (options.chapitre && slug !== options.chapitre) continue;
        const t = `Chapitre ${ordre.get(slug)}. ${titre}.\n\n${corps}`;
        if (options.apercu) {
            console.log(`===== ${cours}/${slug} =====\n${t}\n`);
            continue;
        }
        const cible = path.join(SORTIE, cours, `${slug}.mp3`);
        const fichierSha = path.join(SORTIE, cours, `${slug}.sha1`);
        const empreinte = crypto.createHash('sha1').update(options.voix + t).digest('hex');
        if (!options.force && fs.existsSync(cible) && fs.existsSync(fichierSha) && fs.readFileSync(fichierSha, 'utf8').trim() === empreinte) {
            console.log(`  =  ${slug} : à jour`);
            continue;
        }
        process.stdout.write(`  ♪  ${slug} (${t.length} caractères)… `);
        try {
            const mp3 = await synthetiser(t, options.voix);
            fs.mkdirSync(path.dirname(cible), {recursive: true});
            fs.writeFileSync(cible, mp3);
            fs.writeFileSync(fichierSha, empreinte + '\n');
            console.log(`OK (${(mp3.length / 1e6).toFixed(1)} Mo)`);
        } catch (e) {
            console.log('ÉCHEC');
            console.error(`     ${e.message ?? e}`);
            erreurs++;
        }
    }

    // pistes orphelines (chapitre supprimé, renommé ou devenu interactif)
    const dossier = path.join(SORTIE, cours);
    if (!options.apercu && !options.chapitre && fs.existsSync(dossier)) {
        for (const f of fs.readdirSync(dossier)) {
            const slug = f.replace(/\.(mp3|sha1)$/, '');
            if (!attendus.has(slug)) {
                fs.rmSync(path.join(dossier, f));
                console.log(`  ✗  ${f} : supprimé (chapitre absent)`);
            }
        }
    }
}

if (!options.apercu) {
    const pistes = fs.existsSync(SORTIE)
        ? fs.readdirSync(SORTIE).flatMap((c) =>
            fs.statSync(path.join(SORTIE, c)).isDirectory()
                ? fs.readdirSync(path.join(SORTIE, c)).filter((f) => f.endsWith('.mp3')).map((f) => `${c}/${f.slice(0, -4)}`)
                : [])
        : [];
    pistes.sort();
    fs.writeFileSync(LISTE, JSON.stringify(pistes, null, 1) + '\n');
    console.log(`\n${pistes.length} piste(s) audio. Penser à committer public/audio/ et ${LISTE}.`);
}
process.exit(erreurs ? 1 : 0);
