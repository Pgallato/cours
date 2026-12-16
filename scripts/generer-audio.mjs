// Génère (ou met à jour) la version audio des chapitres : public/audio/<cours>/<chapitre>.mp3
// Lancé par « npm run audio » (build du site, puis ce script). Voix Microsoft Edge (edge-tts) via msedge-tts.
//
// Le texte lu n'est pas extrait de la page : c'est un script parlé rédigé pour chaque chapitre,
// src/content/cours/<cours>/audio/<NN-slug>.md (règles : skill « script-audio »). Un chapitre sans script
// n'a pas de piste. Le script commence par un frontmatter « source: <sha1 du .mdx> » : s'il ne correspond
// plus au chapitre (modifié depuis), le script est déclaré périmé et la piste n'est pas régénérée
// (--force pour passer outre, --marquer pour enregistrer l'empreinte après mise à jour du script).
//
// Chaque section « ## Titre » du script est synthétisée à part : son instant de début dans la piste est
// gardé (synchronisation avec la page : section surlignée, bouton « écouter d'ici »). Les titres sont
// rapprochés des <h2> de la page construite (dist/) pour connaître leur id.
//
// Seuls les chapitres dont le texte a changé sont régénérés : l'empreinte du texte lu et les instants des
// sections sont gardés dans <chapitre>.json à côté du MP3. Les pistes de chapitres sans script sont effacées.
//
// Usage :
//   npm run audio                              cours qui ont déjà un dossier public/audio/<cours>/
//   npm run audio -- probabilites              ajouter (ou mettre à jour) un cours précis
//   npm run audio -- reseaux --chapitre le-protocole-ipv4 --force
//   npm run audio -- --parallele 4             requêtes simultanées au service (8 par défaut : le débit du service plafonne là)
//   node scripts/generer-audio.mjs --apercu reseaux        texte lu, scripts manquants ou périmés (sans rien générer)
//   node scripts/generer-audio.mjs --marquer reseaux [--chapitre le-protocole-ipv4]   script relu : empreinte à jour
// Pendant la synthèse : barre de progression sur place dans un terminal (« [█████░░░░░] 48 % · 12/46 pistes · ~9 min »,
// pourcentage sur les caractères synthétisés), sinon (sortie redirigée) une ligne après chaque piste et au plus toutes les 30 s.
// Nécessite un accès Internet à speech.platform.bing.com.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {parse} from 'node-html-parser';
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';

const VOIX_DEFAUT = 'fr-FR-HenriNeural';
const DIST = 'dist/cours';
const CONTENU = 'src/content/cours';
const SORTIE = 'public/audio';
const LISTE = 'src/lib/pistes-audio.json'; // lue par la page chapitre : pistes et instants des sections
const TAILLE_BLOC = 2500; // caractères par requête au service (il refuse les textes trop longs)
const OCTETS_PAR_SECONDE = 48000 / 8; // MP3 à débit constant de 48 kbit/s (format demandé ci-dessous)

const sha1 = (t) => crypto.createHash('sha1').update(t).digest('hex');

/** Clé de rapprochement d'un titre : lettres et chiffres seulement (apostrophes, ponctuation, formules ignorées). */
const cle = (t) => t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

/** Script : { source, sections: [{titre|null, texte}] }. Le texte d'une section commence par son titre (lu). */
function lireScript(fichier) {
    const brut = fs.readFileSync(fichier, 'utf8').replace(/\r\n/g, '\n');
    const m = brut.match(/^---\n([\s\S]*?)\n---\n?/);
    const source = m?.[1].match(/^source:\s*([0-9a-f]{40})\s*$/m)?.[1] ?? null;
    const corps = m ? brut.slice(m[0].length) : brut;
    const sections = [];
    let courante = {titre: null, lignes: []};
    for (const ligne of corps.split('\n')) {
        // « ## Titre exact || titre prononcé » : le titre exact sert à la synchronisation, l'autre est lu
        const h2 = ligne.match(/^##\s+(.+?)\s*$/);
        if (h2) {
            const [titre, dit = titre] = h2[1].split(/\s*\|\|\s*/);
            sections.push(courante);
            courante = {titre, lignes: [ponctuer(dit), '']};
            continue;
        }
        const h3 = ligne.match(/^###\s+(.+?)\s*$/);
        courante.lignes.push(h3 ? ponctuer(h3[1].split(/\s*\|\|\s*/).pop()) : ligne);
    }
    sections.push(courante);
    return {
        source,
        sections: sections
            .map((s) => ({titre: s.titre, texte: paragraphes(s.lignes.join('\n'))}))
            .filter((s) => s.texte),
    };
}

const ponctuer = (t) => (/[.!?:;…]$/.test(t) ? t : `${t}.`);

/** Paragraphes (séparés par une ligne vide) → une ligne chacun : la voix marque une pause entre deux lignes. */
const paragraphes = (t) =>
    t
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\s+/g, ' ').trim())
        .filter(Boolean)
        .join('\n');

/** Ids des <h2> de la page construite, par clé de titre (formules KaTeX remplacées par leur source). */
function idsSections(html) {
    const racine = parse(html);
    const prose = racine.querySelector('.prose-cours');
    const ids = new Map();
    for (const h2 of prose?.querySelectorAll('h2[id]') ?? []) {
        for (const k of h2.querySelectorAll('.katex')) k.replaceWith(k.querySelector('annotation')?.text ?? '');
        for (const b of h2.querySelectorAll('button, svg, .no-print')) b.remove();
        ids.set(cle(h2.text), h2.getAttribute('id'));
    }
    return {titre: racine.querySelector('h1')?.text.replace(/\s+/g, ' ').trim() ?? '', ids};
}

/** Découpe le texte en blocs de taille raisonnable, aux fins de paragraphe (sinon de phrase). */
function decouper(t) {
    const morceaux = t.split('\n').flatMap((ligne) => (ligne.length > TAILLE_BLOC ? ligne.split(/(?<=[.!?…:;])\s+/) : [ligne]));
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

const DELAI_REQUETE = 120_000; // ms : au-delà, la requête est abandonnée (comptée comme un échec)

/** Une requête au service : un bloc de texte → MP3. Rejette sur échec, réponse vide ou délai dépassé. */
async function requete(bloc, voix) {
    const tts = new MsEdgeTTS();
    let minuteur;
    try {
        const delai = new Promise((_, rejeter) => {
            minuteur = setTimeout(() => rejeter(new Error('délai dépassé')), DELAI_REQUETE);
        });
        const synthese = (async () => {
            await tts.setMetadata(voix, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
            const {audioStream} = tts.toStream(xml(bloc));
            const donnees = [];
            for await (const d of audioStream) donnees.push(d);
            if (!donnees.length) throw new Error('réponse vide du service');
            return Buffer.concat(donnees);
        })();
        synthese.catch(() => {}); // si le délai gagne la course
        return await Promise.race([synthese, delai]);
    } finally {
        clearTimeout(minuteur);
        tts.close();
    }
}

/**
 * Limiteur du nombre de requêtes simultanées au service (file d'attente dans l'ordre d'arrivée : les blocs
 * d'un chapitre passent avant ceux du chapitre suivant).
 */
class Limiteur {
    constructor(limite) {
        this.limite = limite;
        this.actives = 0;
        this.file = [];
    }
    async prendre() {
        if (this.actives < this.limite && !this.file.length) {
            this.actives++;
            return;
        }
        await new Promise((r) => this.file.push(r));
    }
    rendre() {
        const suivant = this.file.shift();
        if (suivant) suivant(); // la place passe directement au suivant
        else this.actives--;
    }
}

/* ---------- Progression : barre sur place (terminal) ou lignes régulières (sortie redirigée) ---------- */

const TTY = Boolean(process.stdout.isTTY);
const progression = {total: 0, fait: 0, pistes: 0, nbPistes: 0, debut: 0, active: false};

function duree(s) {
    if (s === 0) return 'terminé';
    if (!Number.isFinite(s)) return 'estimation…';
    if (s < 60) return `~${Math.max(1, Math.round(s))} s`;
    if (s < 3600) return `~${Math.round(s / 60)} min`;
    return `~${Math.floor(s / 3600)} h ${String(Math.round((s % 3600) / 60)).padStart(2, '0')}`;
}

/** « 48 % · 12/46 pistes · ~9 min » : pourcentage sur les caractères synthétisés, temps restant extrapolé. */
function etatProgression() {
    const p = progression.total ? progression.fait / progression.total : 1;
    const ecoule = (Date.now() - progression.debut) / 1000;
    const reste = p >= 1 ? 0 : p > 0.02 && ecoule > 10 ? (ecoule * (1 - p)) / p : NaN;
    return {p, texte: `${Math.floor(p * 100)} % · ${progression.pistes}/${progression.nbPistes} pistes · ${duree(reste)}`};
}

function barre() {
    const {p, texte} = etatProgression();
    const plein = Math.round(p * 20);
    return `[${'█'.repeat(plein)}${'░'.repeat(20 - plein)}] ${texte}`;
}

function redessiner() {
    if (TTY && progression.active) process.stdout.write(`\r\x1b[2K${barre()}`);
}

/** Message pendant la synthèse : en terminal, la barre est effacée, le message écrit, puis la barre redessinée. */
function journal(message, erreur = false) {
    if (TTY && progression.active) process.stdout.write('\r\x1b[2K');
    (erreur ? console.warn : console.log)(message);
    redessiner();
}

let derniereLigne = 0;
function ligneProgression() {
    if (TTY) return;
    derniereLigne = Date.now();
    console.log(`  …  ${etatProgression().texte}`);
}

/* ---------- File de synthèse ---------- */

/**
 * Synthétise les pistes : chaque section est découpée en blocs, et tous les blocs passent par un même
 * limiteur de requêtes simultanées (--parallele). Les blocs d'un chapitre sont demandés avant ceux du
 * suivant ; une piste est écrite dès que tous ses blocs sont revenus.
 */
async function synthetiserTout(taches) {
    const limiteur = new Limiteur(Math.max(1, Number(options.parallele) || 1));
    for (const tache of taches) {
        tache.blocs = tache.segments.map((s) => decouper(s.texte));
        tache.taille = tache.blocs.flat().reduce((n, b) => n + b.length, 0);
        tache.fait = 0;
    }
    Object.assign(progression, {
        total: taches.reduce((n, t) => n + t.taille, 0),
        fait: 0,
        pistes: 0,
        nbPistes: taches.length,
        debut: Date.now(),
        active: true,
    });
    derniereLigne = Date.now();
    console.log(`\n${taches.length} piste(s) à générer (${progression.total} caractères), ${limiteur.limite} requête(s) simultanée(s)…`);
    redessiner();
    const minuteur = TTY ? setInterval(redessiner, 1000) : setInterval(() => Date.now() - derniereLigne >= 30_000 && ligneProgression(), 5000);

    /** Un bloc : jusqu'à 3 essais ; la place dans le limiteur est rendue pendant l'attente entre deux essais. */
    async function bloc(tache, texte) {
        for (let essai = 1; ; essai++) {
            if (tache.echec) throw tache.echec;
            await limiteur.prendre();
            try {
                const mp3 = await requete(texte, options.voix);
                if (!tache.echec) {
                    tache.fait += texte.length;
                    progression.fait += texte.length;
                }
                return mp3;
            } catch (e) {
                if (essai >= 3) throw e;
                journal(`    ${tache.nom} : essai ${essai}/3 raté (${e.message ?? e}), nouvel essai…`, true);
            } finally {
                limiteur.rendre();
            }
            await new Promise((r) => setTimeout(r, 5000 * essai));
        }
    }

    await Promise.all(
        taches.map(async (tache) => {
            try {
                const parSegment = await Promise.all(
                    tache.blocs.map((blocs) =>
                        Promise.all(
                            blocs.map((b) =>
                                bloc(tache, b).catch((e) => {
                                    tache.echec ??= e;
                                    throw e;
                                }),
                            ),
                        ),
                    ),
                );
                const morceaux = [];
                const instants = [];
                let octets = 0;
                tache.segments.forEach((s, i) => {
                    if (s.id) instants.push([s.id, Math.round((octets / OCTETS_PAR_SECONDE) * 10) / 10]);
                    for (const mp3 of parSegment[i]) {
                        morceaux.push(mp3); // des trames MP3 mises bout à bout forment un MP3 valide
                        octets += mp3.length;
                    }
                });
                fs.mkdirSync(path.dirname(tache.cible), {recursive: true});
                fs.writeFileSync(tache.cible, Buffer.concat(morceaux));
                fs.writeFileSync(tache.fichierInfo, JSON.stringify({empreinte: tache.empreinte, sections: instants}) + '\n');
                fs.rmSync(tache.cible.replace(/\.mp3$/, '.sha1'), {force: true}); // ancien format
                progression.pistes++;
                journal(`  ✓  ${tache.nom} : OK (${(octets / 1e6).toFixed(1)} Mo, ${Math.round(octets / OCTETS_PAR_SECONDE / 60)} min)`);
            } catch (e) {
                // blocs de la piste abandonnés : ils sortent du total pour garder un pourcentage juste
                tache.echec ??= e;
                progression.total -= tache.taille;
                progression.fait -= tache.fait;
                journal(`  ✗  ${tache.nom} : ÉCHEC (${e.message ?? e})`);
                erreurs++;
            }
            ligneProgression();
        }),
    );
    clearInterval(minuteur);
    redessiner();
    progression.active = false;
    if (TTY) process.stdout.write('\n');
}

const {values: options, positionals} = parseArgs({
    allowPositionals: true,
    options: {
        chapitre: {type: 'string'},
        voix: {type: 'string', default: VOIX_DEFAUT},
        force: {type: 'boolean', default: false},
        apercu: {type: 'boolean', default: false},
        marquer: {type: 'boolean', default: false},
        // requêtes simultanées au service : le débit plafonne à 8 (au-delà, seule la latence augmente ; scripts/banc-tts.mjs)
        parallele: {type: 'string', default: '8'},
    },
});

if (!options.marquer && !fs.existsSync(DIST)) {
    console.error('dist/ absent : lancer « npm run audio » (qui construit le site) plutôt que ce script seul.');
    process.exit(1);
}
const coursDemandes = positionals.length
    ? positionals
    : fs.existsSync(SORTIE)
      ? fs.readdirSync(SORTIE).filter((d) => fs.statSync(path.join(SORTIE, d)).isDirectory())
      : [];
if (!coursDemandes.length) {
    console.error('Aucun cours à traiter. Exemple : npm run audio -- reseaux');
    process.exit(1);
}

let erreurs = 0;
const taches = []; // synthèses à faire, lancées après l'inventaire de tous les cours
const avertissements = [];
for (const cours of coursDemandes) {
    if (!fs.existsSync(path.join(CONTENU, cours))) {
        console.error(`✗ cours inconnu : ${cours}`);
        erreurs++;
        continue;
    }
    console.log(`\n${cours}`);
    // numéro de chapitre = rang du fichier NN-titre.mdx
    const fichiers = fs.readdirSync(path.join(CONTENU, cours)).filter((f) => /^\d\d-.*\.mdx$/.test(f)).sort();
    const attendus = new Set();

    for (const [rang, fichier] of fichiers.entries()) {
        const slug = fichier.slice(3, -4);
        const mdx = path.join(CONTENU, cours, fichier);
        const script = path.join(CONTENU, cours, 'audio', fichier.replace(/\.mdx$/, '.md'));
        const source = fs.readFileSync(mdx, 'utf8');
        const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
        if (/^audio:\s*false\s*$/m.test(frontmatter) || !fs.existsSync(script)) {
            console.log(`  -  ${slug} : pas de script, pas de piste`);
            continue;
        }
        if (options.chapitre && slug !== options.chapitre) {
            attendus.add(slug);
            continue;
        }
        if (options.marquer) {
            const brut = fs.readFileSync(script, 'utf8');
            const nouveau = /^---\r?\n[\s\S]*?^source:.*$/m.test(brut)
                ? brut.replace(/^source:.*$/m, `source: ${sha1(source)}`)
                : `---\nsource: ${sha1(source)}\n---\n\n${brut}`;
            fs.writeFileSync(script, nouveau);
            console.log(`  ✓  ${slug} : script marqué à jour`);
            continue;
        }
        const page = path.join(DIST, cours, slug, 'index.html');
        if (!fs.existsSync(page)) {
            console.log(`  -  ${slug} : page absente de dist/ (brouillon ?)`);
            continue;
        }
        attendus.add(slug);
        const {source: empreinteSource, sections} = lireScript(script);
        if (empreinteSource !== sha1(source)) {
            const msg = `${cours}/${slug} : script périmé (le chapitre a changé depuis sa rédaction) — le mettre à jour puis --marquer`;
            if (!options.force) {
                console.log(`  ✗  ${msg}`);
                avertissements.push(msg);
                if (!options.apercu) {
                    erreurs++;
                    continue;
                }
            }
        }
        const {titre, ids} = idsSections(fs.readFileSync(page, 'utf8'));
        const segments = [{id: null, texte: `Chapitre ${rang + 1}. ${ponctuer(titre)}`}];
        for (const s of sections) {
            let id = null;
            if (s.titre) {
                id = ids.get(cle(s.titre)) ?? null;
                if (!id) avertissements.push(`${cours}/${slug} : titre « ${s.titre} » absent de la page (section non synchronisée)`);
            }
            if (s.titre || segments.length > 1) segments.push({id, texte: s.texte});
            else segments[0].texte += `\n${s.texte}`; // texte avant le premier titre : avec l'annonce
        }
        const t = segments.map((s) => s.texte).join('\n\n');
        if (options.apercu) {
            console.log(`===== ${cours}/${slug} =====\n${t}\n`);
            continue;
        }
        const cible = path.join(SORTIE, cours, `${slug}.mp3`);
        const fichierInfo = path.join(SORTIE, cours, `${slug}.json`);
        const empreinte = sha1(options.voix + JSON.stringify(segments));
        const info = fs.existsSync(fichierInfo) ? JSON.parse(fs.readFileSync(fichierInfo, 'utf8')) : null;
        if (!options.force && fs.existsSync(cible) && info?.empreinte === empreinte) {
            console.log(`  =  ${slug} : à jour`);
            continue;
        }
        // synthèse mise en file : les blocs de tous les chapitres passent par un même limiteur (--parallele)
        taches.push({nom: `${cours}/${slug}`, cible, fichierInfo, empreinte, segments, caracteres: t.length});
    }

    // pistes orphelines (chapitre supprimé, renommé, sans script) et fichiers de l'ancien format
    const dossier = path.join(SORTIE, cours);
    if (!options.apercu && !options.marquer && !options.chapitre && fs.existsSync(dossier)) {
        for (const f of fs.readdirSync(dossier)) {
            const slug = f.replace(/\.(mp3|json|sha1)$/, '');
            if (!attendus.has(slug) || f.endsWith('.sha1')) {
                fs.rmSync(path.join(dossier, f));
                console.log(`  ✗  ${f} : supprimé`);
            }
        }
    }
}

if (taches.length) await synthetiserTout(taches);

if (avertissements.length) console.warn(`\nÀ vérifier :\n  ${avertissements.join('\n  ')}`);

if (!options.apercu && !options.marquer) {
    const pistes = {};
    for (const c of fs.existsSync(SORTIE) ? fs.readdirSync(SORTIE).sort() : []) {
        if (!fs.statSync(path.join(SORTIE, c)).isDirectory()) continue;
        for (const f of fs.readdirSync(path.join(SORTIE, c)).sort()) {
            if (!f.endsWith('.mp3')) continue;
            const slug = f.slice(0, -4);
            const info = path.join(SORTIE, c, `${slug}.json`);
            pistes[`${c}/${slug}`] = fs.existsSync(info) ? JSON.parse(fs.readFileSync(info, 'utf8')).sections : [];
        }
    }
    fs.writeFileSync(LISTE, JSON.stringify(pistes) .replace(/\],"/g, '],\n"').replace(/^\{/, '{\n').replace(/\}$/, '\n}') + '\n');
    console.log(`\n${Object.keys(pistes).length} piste(s) audio. Penser à committer public/audio/ et ${LISTE}.`);
}
process.exit(erreurs ? 1 : 0);
