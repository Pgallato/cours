/**
 * Quiz : correction immédiate, score, « Refaire mes erreurs », tirage aléatoire (data-nombre)
 * et meilleur score mémorisé dans localStorage (« carnet:quiz:<id> »).
 * Les questions générées (data-generateur) reçoivent de nouvelles valeurs à chaque réinitialisation.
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

async function monter(quiz: HTMLElement) {
    quiz.dataset.pret = '';
    const cle = `carnet:${quiz.dataset.quiz}`;
    const nombre = Number(quiz.dataset.nombre) || 0;
    const liste = quiz.querySelector<HTMLElement>('.quiz-liste')!;
    const questions = [...liste.querySelectorAll<HTMLElement>('.quiz-q')];
    const score = quiz.querySelector<HTMLElement>('.quiz-score')!;
    const btnErreurs = quiz.querySelector<HTMLButtonElement>('.quiz-erreurs')!;
    const btnRecommencer = quiz.querySelector<HTMLButtonElement>('.quiz-recommencer')!;
    const compte = quiz.querySelector<HTMLElement>('.quiz-compte')!;
    const resultats = new Map<HTMLElement, boolean>();

    const visibles = () => questions.filter((q) => !q.hidden);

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

    function corriger(q: HTMLElement, juste: boolean, choisies: number[] = []) {
        resultats.set(q, juste);
        q.dataset.etat = juste ? 'juste' : 'faux';
        q.querySelectorAll<HTMLButtonElement>('.quiz-option').forEach((o) => {
            o.disabled = true;
            if (o.hasAttribute('data-bonne')) o.classList.add('est-bonne');
            else if (choisies.includes(Number(o.dataset.i))) o.classList.add('est-fausse');
        });
        q.querySelectorAll<HTMLInputElement | HTMLButtonElement>('.quiz-champ, .quiz-valider').forEach((e) => (e.disabled = true));
        const expl = q.querySelector<HTMLElement>('.quiz-expl')!;
        // « Réponse par réponse » dans l'ordre où les propositions sont affichées (elles sont mélangées)
        const pourquoi = expl.querySelector<HTMLElement>('.quiz-pourquoi');
        if (pourquoi) {
            const lignes = new Map([...pourquoi.children].map((li) => [(li as HTMLElement).dataset.i, li]));
            q.querySelectorAll<HTMLButtonElement>('.quiz-option').forEach((o) => {
                const li = lignes.get(o.dataset.i);
                if (li) pourquoi.append(li);
            });
        }
        expl.hidden = false;
        expl.querySelector('.quiz-verdict')!.textContent = juste ? '✓ Bonne réponse.' : '✗ Pas tout à fait.';
        q.querySelector<HTMLElement>('.quiz-attendu')?.toggleAttribute('hidden', juste);
        maj();
    }

    function reinitialiser(q: HTMLElement) {
        resultats.delete(q);
        delete q.dataset.etat;
        const g = generateurs.get(q);
        if (g) regenerer(q, g);
        q.querySelectorAll<HTMLButtonElement>('.quiz-option').forEach((o) => {
            o.disabled = false;
            o.classList.remove('est-bonne', 'est-fausse');
            if (o.hasAttribute('aria-pressed')) o.setAttribute('aria-pressed', 'false');
        });
        q.querySelectorAll<HTMLInputElement | HTMLButtonElement>('.quiz-champ, .quiz-valider').forEach((e) => (e.disabled = false));
        const champ = q.querySelector<HTMLInputElement>('.quiz-champ');
        if (champ) champ.value = '';
        q.querySelector<HTMLElement>('.quiz-expl')!.hidden = true;
        // ordre des propositions renouvelé (au-delà de deux : pas de « vrai / faux » inversé)
        const choix = q.querySelector<HTMLElement>('.quiz-choix');
        if (choix && choix.children.length > 2) choix.append(...melanger([...choix.children]));
    }

    function maj() {
        const vis = visibles();
        const repondues = vis.filter((q) => resultats.has(q));
        const justes = repondues.filter((q) => resultats.get(q)).length;
        const fini = repondues.length === vis.length;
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
            const choisies = new Set(melanger(questions).slice(0, nombre));
            questions.forEach((q) => (q.hidden = !choisies.has(q)));
            liste.append(...melanger(questions));
        }
        score.textContent = "Répondez aux questions : la correction s'affiche aussitôt.";
        btnErreurs.hidden = true;
        afficherMeilleur();
    }

    // délégation : les questions générées sont reconstruites à chaque tirage
    const options = (q: HTMLElement) => [...q.querySelectorAll<HTMLButtonElement>('.quiz-option')];
    const bonnes = (q: HTMLElement) => (q.dataset.bonnes ?? '').split(',').filter(Boolean).map(Number);

    function validerSaisie(q: HTMLElement) {
        const champ = q.querySelector<HTMLInputElement>('.quiz-champ');
        if (!champ || champ.disabled) return;
        if (!champ.value.trim()) return champ.focus();
        const acceptees = (JSON.parse(q.dataset.saisie ?? '[]') as string[]).map(normaliser);
        corriger(q, acceptees.includes(normaliser(champ.value)));
    }

    for (const q of questions) {
        q.addEventListener('click', (e) => {
            const cible = e.target as HTMLElement;
            const option = cible.closest<HTMLButtonElement>('.quiz-option');
            const type = q.dataset.type;
            if (option && !option.disabled) {
                const i = Number(option.dataset.i);
                if (type === 'qcm') corriger(q, bonnes(q).includes(i), [i]);
                else if (type === 'multi') option.setAttribute('aria-pressed', String(option.getAttribute('aria-pressed') !== 'true'));
                return;
            }
            const valider = cible.closest<HTMLButtonElement>('.quiz-valider');
            if (!valider || valider.disabled) return;
            if (type === 'multi') {
                const b = bonnes(q);
                const choisies = options(q).filter((o) => o.getAttribute('aria-pressed') === 'true').map((o) => Number(o.dataset.i));
                corriger(q, choisies.length === b.length && choisies.every((i) => b.includes(i)), choisies);
            } else validerSaisie(q);
        });
        q.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && (e.target as HTMLElement).classList.contains('quiz-champ')) validerSaisie(q);
        });
    }

    btnRecommencer.addEventListener('click', () => {
        tirer();
        quiz.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
    btnErreurs.addEventListener('click', () => {
        for (const q of visibles()) {
            if (resultats.get(q)) q.hidden = true;
            else reinitialiser(q);
        }
        btnErreurs.hidden = true;
        maj();
        quiz.scrollIntoView({behavior: 'smooth', block: 'start'});
    });

    tirer();
}
