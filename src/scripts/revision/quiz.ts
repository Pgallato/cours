/**
 * Quiz : correction immédiate ou à la fin (data-correction, case « Correction à la fin »), score,
 * « Refaire mes erreurs », tirage aléatoire (data-nombre) et meilleur score mémorisé dans localStorage
 * (« carnet:quiz:<id> »).
 * Les questions générées (data-generateur) reçoivent de nouvelles valeurs à chaque réinitialisation.
 * Réservoir de propositions : à chaque réinitialisation, toutes les bonnes et des mauvaises tirées au hasard
 * sont affichées (data-affichees sur .quiz-choix).
 */
import {bonnesDe, creerAlea, definirRenduMath, htmlQuestion, typeQuestion, type Generateur} from '~/lib/revision';
import {chargerGenerateur} from './generateurs';
import {ecrireStockage, lireStockage, melanger, normaliser} from './outils';

interface Historique {
    meilleur?: number;
    total?: number;
    date?: number;
}

export function monterQuiz() {
    document.querySelectorAll<HTMLElement>('[data-quiz]:not([data-pret])').forEach(monter);
}

const MESSAGE_IMMEDIAT = "Répondez aux questions : la correction s'affiche aussitôt.";

async function monter(quiz: HTMLElement) {
    quiz.dataset.pret = '';
    const cle = `carnet:${quiz.dataset.quiz}`;
    const nombre = Number(quiz.dataset.nombre) || 0;
    const liste = quiz.querySelector<HTMLElement>('.quiz-liste')!;
    const questions = [...liste.querySelectorAll<HTMLElement>('.quiz-q')];
    const score = quiz.querySelector<HTMLElement>('.quiz-score')!;
    const btnErreurs = quiz.querySelector<HTMLButtonElement>('.quiz-erreurs')!;
    const btnRecommencer = quiz.querySelector<HTMLButtonElement>('.quiz-recommencer')!;
    const btnCorriger = quiz.querySelector<HTMLButtonElement>('.quiz-corriger')!;
    const caseMode = quiz.querySelector<HTMLInputElement>('.quiz-mode-case')!;
    const compte = quiz.querySelector<HTMLElement>('.quiz-compte')!;
    const resultats = new Map<HTMLElement, boolean>();
    let aLaFin = quiz.dataset.correction === 'fin';
    caseMode.checked = aLaFin;

    const visibles = () => questions.filter((q) => !q.hidden);
    const enAttente = () => visibles().filter((q) => !resultats.has(q));

    // générateurs des questions à valeurs aléatoires
    const generateurs = new Map<HTMLElement, Generateur>();
    await Promise.all(
        questions
            .filter((q) => q.dataset.generateur)
            .map(async (q) => {
                const g = await chargerGenerateur(q.dataset.generateur!);
                if (g) generateurs.set(q, g);
            }),
    );
    // formules `$…$` (<Quiz maths>) dans les questions générées : KaTeX chargé seulement dans ce cas
    const maths = quiz.hasAttribute('data-maths');
    if (maths && generateurs.size > 0) {
        const {default: katex} = await import('katex');
        definirRenduMath((tex) => katex.renderToString(tex, {throwOnError: false, output: 'html'}));
    }

    function regenerer(q: HTMLElement, g: Generateur) {
        const nq = g(creerAlea());
        q.dataset.type = typeQuestion(nq);
        q.dataset.bonnes = bonnesDe(nq).join(',');
        if (nq.saisie) q.dataset.saisie = JSON.stringify(nq.saisie);
        else delete q.dataset.saisie;
        q.innerHTML = htmlQuestion(nq, maths);
    }

    // propositions visibles seulement (réservoir) ; délégation : les questions générées sont reconstruites
    const options = (q: HTMLElement) => [...q.querySelectorAll<HTMLButtonElement>('.quiz-option')].filter((o) => !o.hidden);
    const bonnes = (q: HTMLElement) => (q.dataset.bonnes ?? '').split(',').filter(Boolean).map(Number);
    const choisies = (q: HTMLElement) =>
        options(q)
            .filter((o) => o.getAttribute('aria-pressed') === 'true')
            .map((o) => Number(o.dataset.i));

    /** Réponse donnée (sans la corriger) : propositions choisies ou texte saisi. */
    function repondue(q: HTMLElement) {
        if (q.dataset.type === 'saisie') return !!q.querySelector<HTMLInputElement>('.quiz-champ')?.value.trim();
        return choisies(q).length > 0;
    }

    function juste(q: HTMLElement): [boolean, number[]] {
        if (q.dataset.type === 'saisie') {
            const champ = q.querySelector<HTMLInputElement>('.quiz-champ')!;
            const acceptees = (JSON.parse(q.dataset.saisie ?? '[]') as string[]).map(normaliser);
            return [acceptees.includes(normaliser(champ.value)), []];
        }
        const b = bonnes(q);
        const c = choisies(q);
        return [c.length === b.length && c.every((i) => b.includes(i)), c];
    }

    function corriger(q: HTMLElement, ok: boolean, choix: number[] = []) {
        resultats.set(q, ok);
        q.dataset.etat = ok ? 'juste' : 'faux';
        q.querySelectorAll<HTMLButtonElement>('.quiz-option').forEach((o) => {
            o.disabled = true;
            if (o.hasAttribute('data-bonne')) o.classList.add('est-bonne');
            else if (choix.includes(Number(o.dataset.i))) o.classList.add('est-fausse');
        });
        q.querySelectorAll<HTMLInputElement | HTMLButtonElement>('.quiz-champ, .quiz-valider').forEach((e) => (e.disabled = true));
        const expl = q.querySelector<HTMLElement>('.quiz-expl')!;
        // « Réponse par réponse » : propositions affichées seulement, dans leur ordre d'affichage (mélangé)
        const pourquoi = expl.querySelector<HTMLElement>('.quiz-pourquoi');
        if (pourquoi) {
            const lignes = new Map([...pourquoi.children].map((li) => [(li as HTMLElement).dataset.i, li as HTMLElement]));
            lignes.forEach((li) => (li.hidden = true));
            q.querySelectorAll<HTMLButtonElement>('.quiz-option:not([hidden])').forEach((o) => {
                const li = lignes.get(o.dataset.i);
                if (li) {
                    li.hidden = false;
                    pourquoi.append(li);
                }
            });
        }
        expl.hidden = false;
        expl.querySelector('.quiz-verdict')!.textContent = ok ? '✓ Bonne réponse.' : '✗ Pas tout à fait.';
        q.querySelector<HTMLElement>('.quiz-attendu')?.toggleAttribute('hidden', ok);
    }

    /** Réservoir : toutes les bonnes + des mauvaises tirées au hasard, dans un ordre renouvelé. */
    function tirerPropositions(q: HTMLElement) {
        const zone = q.querySelector<HTMLElement>('.quiz-choix');
        if (!zone) return;
        const toutes = [...zone.querySelectorAll<HTMLButtonElement>('.quiz-option')];
        if (toutes.length <= 2) return; // vrai / faux : ordre fixe
        const affichees = Number(zone.dataset.affichees) || 4;
        const justes = toutes.filter((o) => o.hasAttribute('data-bonne'));
        const fausses = melanger(toutes.filter((o) => !o.hasAttribute('data-bonne'))).slice(0, Math.max(0, affichees - justes.length));
        const montrees = new Set([...justes, ...fausses]);
        toutes.forEach((o) => (o.hidden = !montrees.has(o)));
        zone.append(...melanger(toutes));
    }

    function reinitialiser(q: HTMLElement) {
        resultats.delete(q);
        delete q.dataset.etat;
        const g = generateurs.get(q);
        if (g) regenerer(q, g);
        const multi = q.dataset.type === 'multi';
        q.querySelectorAll<HTMLButtonElement>('.quiz-option').forEach((o) => {
            o.disabled = false;
            o.classList.remove('est-bonne', 'est-fausse');
            // sélection modifiable : en mode « fin », même un QCM simple garde un état choisi / non choisi
            if (multi || aLaFin) o.setAttribute('aria-pressed', 'false');
            else o.removeAttribute('aria-pressed');
        });
        q.querySelectorAll<HTMLInputElement | HTMLButtonElement>('.quiz-champ, .quiz-valider').forEach((e) => (e.disabled = false));
        q.querySelectorAll<HTMLButtonElement>('.quiz-valider').forEach((b) => (b.hidden = aLaFin));
        const champ = q.querySelector<HTMLInputElement>('.quiz-champ');
        if (champ) champ.value = '';
        q.querySelector<HTMLElement>('.quiz-expl')!.hidden = true;
        tirerPropositions(q);
    }

    function maj() {
        const vis = visibles();
        const repondues = vis.filter((q) => resultats.has(q));
        const justes = repondues.filter((q) => resultats.get(q)).length;
        const fini = repondues.length === vis.length;
        const attente = enAttente();
        btnCorriger.hidden = !aLaFin || attente.length === 0;
        btnCorriger.disabled = !attente.every(repondue);
        if (aLaFin && attente.length) {
            const n = attente.filter(repondue).length;
            score.textContent =
                n === attente.length
                    ? 'Toutes les questions ont une réponse : cliquez sur « Corriger ».'
                    : `${n} réponse${n > 1 ? 's' : ''} sur ${attente.length} question${attente.length > 1 ? 's' : ''} · correction à la fin`;
            btnErreurs.hidden = true;
            afficherMeilleur();
            return;
        }
        if (!repondues.length) {
            score.textContent = MESSAGE_IMMEDIAT;
            btnErreurs.hidden = true;
            afficherMeilleur();
            return;
        }
        let texte = `${justes} / ${vis.length} bonne${justes > 1 ? 's' : ''} réponse${justes > 1 ? 's' : ''}`;
        if (!fini) texte += ` · ${vis.length - repondues.length} question(s) restante(s)`;
        else if (justes === vis.length) texte += ' : sans faute !';
        const h = lireStockage<Historique>(cle, {});
        if (fini && vis.length === (nombre || questions.length) && (h.meilleur === undefined || justes > h.meilleur)) {
            ecrireStockage(cle, {meilleur: justes, total: vis.length, date: Date.now()});
        }
        score.textContent = texte;
        btnErreurs.hidden = !(fini && justes < vis.length);
        afficherMeilleur();
    }

    function afficherMeilleur() {
        const h = lireStockage<Historique>(cle, {});
        const base = compte.dataset.base ?? (compte.dataset.base = compte.textContent ?? '');
        compte.textContent = h.meilleur === undefined ? base : `${base} · meilleur score ${h.meilleur} / ${h.total}`;
    }

    function tirer() {
        questions.forEach(reinitialiser);
        if (!nombre) {
            questions.forEach((q) => (q.hidden = false));
        } else {
            const tirees = new Set(melanger(questions).slice(0, nombre));
            questions.forEach((q) => (q.hidden = !tirees.has(q)));
            liste.append(...melanger(questions));
        }
        maj();
    }

    function validerSaisie(q: HTMLElement) {
        const champ = q.querySelector<HTMLInputElement>('.quiz-champ');
        if (!champ || champ.disabled || aLaFin) return;
        if (!champ.value.trim()) return champ.focus();
        corriger(q, ...juste(q));
        maj();
    }

    for (const q of questions) {
        q.addEventListener('click', (e) => {
            const cible = e.target as HTMLElement;
            const option = cible.closest<HTMLButtonElement>('.quiz-option');
            const type = q.dataset.type;
            if (option && !option.disabled) {
                if (type === 'multi') {
                    option.setAttribute('aria-pressed', String(option.getAttribute('aria-pressed') !== 'true'));
                } else if (aLaFin) {
                    options(q).forEach((o) => o.setAttribute('aria-pressed', String(o === option)));
                } else {
                    const i = Number(option.dataset.i);
                    corriger(q, bonnes(q).includes(i), [i]);
                }
                maj();
                return;
            }
            const valider = cible.closest<HTMLButtonElement>('.quiz-valider');
            if (!valider || valider.disabled || aLaFin) return;
            if (type === 'multi') corriger(q, ...juste(q));
            else return validerSaisie(q);
            maj();
        });
        q.addEventListener('input', (e) => {
            if ((e.target as HTMLElement).classList.contains('quiz-champ') && aLaFin) maj();
        });
        q.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && (e.target as HTMLElement).classList.contains('quiz-champ')) validerSaisie(q);
        });
    }

    btnCorriger.addEventListener('click', () => {
        const attente = enAttente();
        if (!attente.every(repondue)) return;
        for (const q of attente) corriger(q, ...juste(q));
        maj();
        quiz.querySelector('.quiz-q[data-etat="faux"]:not([hidden])')?.scrollIntoView({behavior: 'smooth', block: 'center'});
    });
    caseMode.addEventListener('change', () => {
        aLaFin = caseMode.checked;
        quiz.dataset.correction = aLaFin ? 'fin' : 'immediate';
        tirer();
    });
    btnRecommencer.addEventListener('click', () => {
        tirer();
        quiz.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
    btnErreurs.addEventListener('click', () => {
        for (const q of visibles()) {
            if (resultats.get(q)) q.hidden = true;
            else reinitialiser(q);
        }
        maj();
        quiz.scrollIntoView({behavior: 'smooth', block: 'start'});
    });

    tirer();
}
