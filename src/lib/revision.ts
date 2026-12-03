/**
 * Types et outils des composants de révision (Quiz, Flashcards, Ordonner, Checklist).
 * Les données vivent dans le dossier du cours (ex. src/content/cours/reseaux/revision/donnees.ts)
 * et sont passées en props depuis le MDX.
 */

export interface Question {
    /** Thème (sert au filtrage, ex. « ipv4 »). */
    theme?: string;
    /** Énoncé. Balisage court accepté : `code`, **gras**. */
    q: string;
    /** QCM : propositions ; mélangées à l'affichage si plus de deux. */
    choix?: string[];
    /** QCM : indice (ou indices, s'il y a plusieurs bonnes réponses) des bonnes propositions. */
    bonne?: number | number[];
    /** Question à saisir : réponses acceptées (casse, espaces et accents ignorés). */
    saisie?: string[];
    /** Explication affichée après la réponse. */
    explication: string;
    /**
     * QCM (facultatif) : justification de chaque proposition, dans le même ordre que `choix`
     * (pourquoi elle est juste ou fausse). Affichée après la réponse, sous l'explication.
     */
    pourquoi?: string[];
    /** Phrase à retenir (facultative), affichée en fin de correction. */
    retenir?: string;
    /**
     * Question générée : identifiant « <cours>/<nom> » d'un générateur (voir src/scripts/revision/generateurs.ts).
     * Le texte ci-dessus est alors un premier tirage (fait au build) ; le navigateur retire de nouvelles valeurs
     * à chaque affichage, « Recommencer » et « Refaire mes erreurs ».
     */
    generateur?: string;
}

/* ---------- Questions générées (valeurs tirées au hasard) ---------- */

export interface Alea {
    /** Entier uniforme dans [min, max]. */
    entier: (min: number, max: number) => number;
    parmi: <T>(t: readonly T[]) => T;
    /** k éléments distincts de t, dans un ordre aléatoire. */
    plusieurs: <T>(t: readonly T[], k: number) => T[];
}

/** Une question tirée : énoncé, propositions et réponse calculés à partir des valeurs tirées. */
export type QuestionTiree = Omit<Question, 'theme' | 'generateur'>;
export type Generateur = (alea: Alea) => QuestionTiree;

/** Générateur pseudo-aléatoire : graine fixe (build reproductible) ou Math.random (navigateur). */
export function creerAlea(graine?: number): Alea {
    let s = (graine ?? 0) >>> 0;
    const suivant =
        graine === undefined
            ? Math.random
            : () => {
                  // mulberry32
                  s = (s + 0x6d2b79f5) >>> 0;
                  let t = s;
                  t = Math.imul(t ^ (t >>> 15), t | 1);
                  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
                  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
              };
    const entier = (min: number, max: number) => min + Math.floor(suivant() * (max - min + 1));
    const plusieurs = <T>(t: readonly T[], k: number) => {
        const r = [...t];
        for (let i = r.length - 1; i > 0; i--) {
            const j = entier(0, i);
            [r[i], r[j]] = [r[j], r[i]];
        }
        return r.slice(0, k);
    };
    return {entier, parmi: (t) => t[entier(0, t.length - 1)], plusieurs};
}

/** Premier tirage, fait au build avec une graine tirée du nom : le HTML et l'identifiant du quiz restent stables. */
export function tirage(cours: string, nom: string, generateurs: Record<string, Generateur>, theme?: string, k = 0): Question {
    const g = generateurs[nom];
    if (!g) throw new Error(`Générateur inconnu : ${cours}/${nom}`);
    return {theme, ...g(creerAlea(parseInt(empreinte(`${nom}#${k}`), 36))), generateur: `${cours}/${nom}`};
}

/* ---------- Rendu d'une question (partagé par Quiz.astro et le script du quiz) ---------- */

export function typeQuestion(q: QuestionTiree): 'qcm' | 'multi' | 'saisie' {
    if (q.saisie) return 'saisie';
    return [q.bonne ?? 0].flat().length > 1 ? 'multi' : 'qcm';
}

export const bonnesDe = (q: QuestionTiree) => (q.saisie ? [] : [q.bonne ?? 0].flat());

/** Contenu HTML d'un élément .quiz-q. */
export function htmlQuestion(q: QuestionTiree, maths = false): string {
    const type = typeQuestion(q);
    const bonnes = bonnesDe(q);
    let h = `<p class="quiz-enonce">${enLigne(q.q, maths)}</p>`;
    if (type === 'multi') h += '<p class="quiz-aide">Plusieurs réponses possibles.</p>';
    if (q.choix) {
        h += '<div class="quiz-choix" role="group" aria-label="Propositions">';
        q.choix.forEach((c, j) => {
            h += `<button type="button" class="quiz-option" data-i="${j}"${bonnes.includes(j) ? ' data-bonne=""' : ''}${
                type === 'multi' ? ' aria-pressed="false"' : ''
            }>${enLigne(c, maths)}</button>`;
        });
        h += '</div>';
    }
    if (type === 'saisie') {
        h += '<input type="text" class="quiz-champ" aria-label="Votre réponse" autocomplete="off" spellcheck="false" placeholder="Votre réponse">';
    }
    if (type !== 'qcm') h += '<button type="button" class="quiz-bouton quiz-valider">Valider</button>';
    h += '<div class="quiz-expl" hidden><p class="quiz-verdict"></p>';
    if (q.saisie) h += `<p class="quiz-attendu">Réponse attendue : <strong>${enLigne(q.saisie[0], maths)}</strong></p>`;
    h += `<p>${enLigne(q.explication, maths)}</p>`;
    if (q.pourquoi && q.choix) {
        h += '<p class="quiz-sous-titre">Réponse par réponse</p><ul class="quiz-pourquoi">';
        q.choix.forEach((c, j) => {
            if (!q.pourquoi?.[j]) return;
            h += `<li data-i="${j}"${bonnes.includes(j) ? ' class="est-bonne"' : ''}><strong>${enLigne(c, maths)}</strong> : ${enLigne(q.pourquoi[j], maths)}</li>`;
        });
        h += '</ul>';
    }
    if (q.retenir) h += `<p class="quiz-retenir"><strong>À retenir :</strong> ${enLigne(q.retenir, maths)}</p>`;
    h += '</div>';
    return h;
}

export interface Carte {
    theme?: string;
    recto: string;
    verso: string;
}

export interface ElementChecklist {
    texte: string;
    /** Lien vers la fiche ou le chapitre correspondant. */
    lien?: string;
}

const ECHAPPE: Record<string, string> = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'};

/** Rendu d'une formule `$…$` (KaTeX) : injecté côté serveur (revision-katex.ts) et, à la demande, dans le navigateur. */
type RenduMath = (tex: string) => string;
let renduMath: RenduMath | undefined;

export function definirRenduMath(f: RenduMath) {
    renduMath = f;
}

const echapper = (t: string) => t.replace(/[&<>"]/g, (c) => ECHAPPE[c]);

/** Hors `code` : échappe, rend les formules `$…$` (si demandé et si un moteur est défini), puis **gras**. */
function horsCode(texte: string, maths: boolean): string {
    const morceaux = maths && renduMath ? texte.split(/\$([^$\n]+)\$/) : [texte];
    return morceaux
        .map((m, i) => (i % 2 ? renduMath!(m) : echapper(m).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')))
        .join('');
}

/**
 * Texte court → HTML sûr : `code`, **gras** et, si `maths` (prop `maths` des composants, opt-in car d'autres cours
 * écrivent `$FFFE` ou `$HOME`), formules `$…$` en KaTeX ; un `$` dans `code` reste toujours littéral.
 */
export function enLigne(texte: string, maths = false): string {
    return texte
        .split(/`([^`]+)`/)
        .map((m, i) => (i % 2 ? `<code>${echapper(m)}</code>` : horsCode(m, maths)))
        .join('');
}

/** Identifiant stable (clé localStorage) à partir d'un texte. */
export function empreinte(texte: string): string {
    let h = 5381;
    for (let i = 0; i < texte.length; i++) h = ((h << 5) + h + texte.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
}
