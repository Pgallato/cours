// Génère (ou met à jour) la version audio des chapitres : public/audio/<cours>/<chapitre>.mp3
// Lancé par « npm run audio » (build du site, puis ce script). Voix Microsoft Edge (edge-tts) via msedge-tts.
//
// Le texte lu est celui des pages construites (dist/) : exactement le contenu publié, rien n'est réécrit
// (seule l'annonce « Chapitre N. Titre. » est ajoutée). Figures, animations, boutons et composants
// interactifs (quiz, flashcards…) et exercices (énoncé + correction) sont ignorés ; les blocs de code (<pre>) sont remplacés par une courte
// mention (« Exemple de commandes, à lire à l'écran. ») ; l'en-tête des blocs (« Définition : … ») est lu.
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
const TAILLE_BLOC = 2500; // caractères par requête au service (il refuse les textes trop longs)

const A_RETIRER = '[data-audio="non"], .bloc--exercice, svg, figure, button, script, style, audio, .no-print, [data-pagefind-ignore], [data-animation], .katex-html';
const BLOCS = new Set(['p', 'li', 'h2', 'h3', 'h4', 'tr', 'pre', 'blockquote', 'summary', 'dt', 'dd']);

// commandes LaTeX → mots (les autres commandes sont effacées)
const MOTS = {
    times: 'fois', cdot: 'fois', div: 'divisé par', pm: 'plus ou moins', leq: 'inférieur ou égal à', le: 'inférieur ou égal à',
    geq: 'supérieur ou égal à', ge: 'supérieur ou égal à', neq: 'différent de', ne: 'différent de', approx: 'environ égal à',
    simeq: 'environ égal à', equiv: 'équivalent à', sim: 'suit', propto: 'proportionnel à', ll: 'très inférieur à', gg: 'très supérieur à',
    to: 'vers', rightarrow: 'donne', longrightarrow: 'vers', mapsto: 'associe', longmapsto: 'associe', Rightarrow: 'implique',
    Leftrightarrow: 'équivaut à', iff: 'équivaut à', in: 'appartient à', notin: "n'appartient pas à", subset: 'inclus dans',
    cap: 'inter', cup: 'union', emptyset: 'ensemble vide', varnothing: 'ensemble vide', forall: 'pour tout', exists: 'il existe',
    infty: "l'infini", sum: 'somme', prod: 'produit', int: 'intégrale', partial: 'd rond', nabla: 'nabla', mid: 'sachant',
    ldots: 'etc.', cdots: 'etc.', dots: 'etc.', circ: 'rond', ast: 'étoile', star: 'étoile', lim: 'limite',
    log: 'log', ln: 'ln', exp: 'exponentielle', sin: 'sinus', cos: 'cosinus', tan: 'tangente', max: 'max', min: 'min',
    alpha: 'alpha', beta: 'bêta', gamma: 'gamma', Gamma: 'gamma', delta: 'delta', Delta: 'delta', epsilon: 'epsilon',
    varepsilon: 'epsilon', zeta: 'dzêta', eta: 'êta', theta: 'thêta', Theta: 'thêta', kappa: 'kappa', lambda: 'lambda',
    Lambda: 'lambda', mu: 'mu', nu: 'nu', xi: 'ksi', pi: 'pi', Pi: 'pi', rho: 'rhô', sigma: 'sigma', Sigma: 'sigma', tau: 'tau',
    phi: 'phi', varphi: 'phi', Phi: 'phi', chi: 'khi', psi: 'psi', Psi: 'psi', omega: 'oméga', Omega: 'oméga',
};

/** Rend une formule KaTeX prononçable sans en changer le sens. */
function formule(latex) {
    let t = latex.replace(/\\\\(\[[^\]]*\])?/g, ', ').replace(/\\%/g, ' pour cent').replace(/\{,\}/g, ',').replace(/\\[,;:! ]/g, ' ')
        .replace(/\\(left|right|big|Big|bigg|Bigg)\b/g, '').replace(/\\[{}]/g, ' ')
        .replace(/\\(begin|end)\{[^}]*\}(\{[^}]*\})?/g, ' ').replace(/&/g, ' ')
        .replace(/\\(text|mathrm|mathbf|mathit|mathbb|mathcal|operatorname|boldsymbol)\s*\{([^{}]*)\}/g, ' $2 ')
        .replace(/\\boxed\b/g, ' ');
    // structures imbriquées : de l'intérieur vers l'extérieur
    for (let avant = ''; avant !== t;) {
        avant = t;
        t = t.replace(/\\(sum|prod)\s*_\s*\{([^{}]*)\}\s*\^\s*\{?([^{}\s]*)\}?/g, (_, c, a, b) => ` ${MOTS[c]} pour ${a} jusqu'à ${b} `)
            .replace(/\\int\s*_\s*\{?([^{}\s]*)\}?\s*\^\s*\{?([^{}\s]*)\}?/g, ' intégrale de $1 à $2 de ')
            .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1 sur $2 ')
            .replace(/\\binom\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1 parmi $2 ')
            .replace(/\\sqrt\s*\{([^{}]*)\}/g, ' racine de $1 ')
            .replace(/\\(overline|bar)\s*\{([^{}]*)\}/g, ' $2 barre ')
            .replace(/\\(hat|widehat)\s*\{([^{}]*)\}/g, ' $2 chapeau ')
            .replace(/\\vec\s*\{([^{}]*)\}/g, ' vecteur $1 ')
            .replace(/\\underbrace\s*\{([^{}]*)\}\s*_\s*\{([^{}]*)\}/g, ' $1 ($2) ')
            .replace(/\^\s*\{([^{}]*)\}/g, ' puissance $1 ')
            .replace(/_\s*\{([^{}]*)\}/g, ' $1 ')
            .replace(/(?<!\\[a-zA-Z]+\s*|\}\s*|[_^]\s*)\{([^{}]*)\}/g, ' $1 ');
    }
    t = t.replace(/\^\s*(\\[a-zA-Z]+|[a-zA-Z0-9*'])/g, ' puissance $1 ').replace(/_\s*(\\[a-zA-Z]+|[a-zA-Z0-9])/g, ' $1 ');
    t = t.replace(/puissance 2(?![\d,])/g, 'au carré').replace(/puissance 3(?![\d,])/g, 'au cube');
    t = t.replace(/\\([a-zA-Z]+)/g, (_, c) => ` ${MOTS[c] ?? ''} `);
    t = t.replace(/<=/g, ' inférieur ou égal à ').replace(/>=/g, ' supérieur ou égal à ')
        .replace(/</g, ' inférieur à ').replace(/>/g, ' supérieur à ').replace(/=/g, ' égal ');
    return t.replace(/\s+/g, ' ').replace(/\s+([,.)])/g, '$1').replace(/\(\s+/g, '(').trim();
}

/** Texte d'un nœud, morceaux séparés par des espaces (évite « mot1mot2 » entre deux balises). */
function texte(noeud) {
    if (noeud instanceof TextNode) return noeud.text;
    return noeud.childNodes.map(texte).join(' ');
}

function paragraphe(t) {
    const p = parse('<p></p>').querySelector('p');
    p.set_content([new TextNode(t, p)]);
    return p;
}

function annonceCode(pre) {
    const langage = pre.getAttribute('data-language') ?? '';
    if (['bash', 'sh', 'shell', 'console', 'powershell'].includes(langage)) return 'Exemple de commandes';
    if (['plaintext', 'text', 'txt', ''].includes(langage)) return 'Exemple';
    if (['ini', 'conf', 'yaml', 'toml', 'nginx', 'apache'].includes(langage)) return 'Exemple de fichier de configuration';
    if (langage === 'http') return 'Exemple de requête HTTP';
    return 'Exemple de code';
}

// blocs repliés à ne pas lire : uniquement des calculs
const CALCUL_REPLIE = /détail du calcul|démonstration|calcul pas à pas/i;
// cellule « donnée » : nombres, intervalles, opérations, symboles d'unité (formules KaTeX déjà converties en mots exclues)
const CELLULE_DONNEE = /^[\d\s.,;:\[\]()×*/=+\-−–%€$°'’…?|]*$/;

/** Tableau dont les cellules (hors 1re ligne et 1re colonne d'en-tête, au moins 4) sont aux trois quarts des nombres. */
function tableauDeDonnees(table) {
    const lignes = table.querySelectorAll('tr');
    const cellules = lignes.slice(1).flatMap((tr) => tr.querySelectorAll('td, th').slice(1));
    if (cellules.length < 4) return false;
    const valeur = (td) => {
        const ann = td.querySelectorAll('annotation').map((a) => a.text).join(' ');
        // formule : donnée si elle ne contient que des nombres (\frac{1}{15}, 0{,}25…)
        const brut = ann ? ann.replace(/\\[dt]?frac|\\[a-z]+\b|[{}]/g, ' ') : td.text;
        return brut.replace(/\s+/g, ' ').trim();
    };
    const donnees = cellules.filter((td) => CELLULE_DONNEE.test(valeur(td))).length;
    return donnees / cellules.length >= 0.75;
}

const contientBloc =(el) => el.querySelectorAll('*').some((e) => BLOCS.has(e.tagName?.toLowerCase()));

function texteChapitre(html) {
    const racine = parse(html, {blockTextElements: {script: true, style: true}});
    const titre = texte(racine.querySelector('h1')).replace(/\s+/g, ' ').trim();
    const prose = racine.querySelector('.prose-cours');
    // détails de calcul et démonstrations repliés : suites d'opérations, inaudibles (repliés aussi à l'écran)
    for (const s of prose.querySelectorAll('details > summary')) {
        if (CALCUL_REPLIE.test(s.text)) s.parentNode.remove();
    }
    // tableaux de valeurs (tables de lois, séries statistiques…) : une dictée de nombres, seulement signalés
    for (const table of prose.querySelectorAll('table')) {
        if (tableauDeDonnees(table)) table.replaceWith(paragraphe('Tableau de valeurs à lire à l\'écran.'));
    }
    // formule centrée : hors de tout paragraphe, à lire comme un paragraphe
    for (const k of prose.querySelectorAll('.katex-display')) {
        const ann = k.querySelector('annotation');
        k.replaceWith(ann ? paragraphe(formule(ann.text)) : new TextNode(' ', k.parentNode));
    }
    for (const k of prose.querySelectorAll('.katex')) {
        const ann = k.querySelector('annotation');
        k.replaceWith(new TextNode(ann ? ` ${formule(ann.text)} ` : ' ', k.parentNode));
    }
    // bloc qui contient une correction repliée : un exercice déguisé en exemple, retiré comme les exercices
    for (const s of prose.querySelectorAll('details > summary')) {
        if (/correction/i.test(s.text)) (s.parentNode.closest('.bloc') ?? s.parentNode).remove();
    }
    // en-tête des blocs pédagogiques (« Définition », « Exemple : titre »…) : un <div>, à lire comme un paragraphe
    for (const tete of prose.querySelectorAll('.bloc-tete')) {
        const type = tete.querySelector('.bloc-type')?.text.trim() ?? '';
        const titre = tete.querySelector('.bloc-titre')?.text.trim();
        const annonce = !titre ? type : titre.toLowerCase().startsWith(type.toLowerCase()) ? titre : `${type} : ${titre}`;
        tete.replaceWith(paragraphe(`${annonce}.`));
    }
    // code, fichiers de configuration, sorties de commandes : illisibles à l'oral, seulement signalés
    for (const pre of prose.querySelectorAll('pre')) pre.replaceWith(paragraphe(`${annonceCode(pre)} à lire à l'écran.`));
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
        // titre de section vidée (ex. « Exercices ») : remplacé par le titre suivant
        if (t.startsWith('\n') && morceaux.at(-1)?.startsWith('\n')) morceaux.pop();
        // tableaux dupliqués pour le mobile : une seule lecture
        if (morceaux.at(-1) !== t) morceaux.push(t);
    }
    if (morceaux.at(-1)?.startsWith('\n')) morceaux.pop();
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
        // « audio: false » dans le frontmatter : chapitre écarté (outils interactifs, rien d'utile à écouter)
        const source = fs.readFileSync(path.join(CONTENU, cours, fichiers[ordre.get(slug) - 1]), 'utf8');
        const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
        const sansAudio = /^audio:\s*false\s*$/m.test(frontmatter);
        if (corps.length < MIN_CARACTERES || sansAudio) {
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
