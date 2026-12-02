/**
 * Formules centrées sans défilement horizontal. Pour une formule plus large que sa colonne :
 * 1. si une réduction modérée (jusqu'à UNE_LIGNE_MIN) suffit, la formule reste sur une ligne, réduite ;
 * 2. sinon elle passe à la ligne (rendu souple de src/lib/remark-formules.mjs : coupure après =, +, −…),
 *    puis la ligne la plus longue est réduite si besoin, jusqu'à TAILLE_MIN.
 * Au-delà, la formule doit être réécrite dans le MDX (contrôle : scripts/mesurer-formules.js, voir CLAUDE.md).
 * Recalcul au redimensionnement et à l'ouverture d'un bloc replié.
 */
const UNE_LIGNE_MIN = 0.85;
const TAILLE_MIN = 0.7;

function ajuster(racine: ParentNode = document) {
    for (const bloc of racine.querySelectorAll<HTMLElement>('.katex-display')) {
        const formule = bloc.querySelector<HTMLElement>(':scope > .katex');
        if (!formule) continue;
        formule.style.fontSize = '';
        formule.style.whiteSpace = 'nowrap';
        bloc.classList.remove('ajustee');
        const dispo = bloc.clientWidth - 2;
        if (dispo <= 0) continue; // bloc replié : traité à l'ouverture
        const base = parseFloat(getComputedStyle(formule).fontSize);
        const uneLigne = formule.scrollWidth;
        if (uneLigne <= dispo) continue;
        bloc.classList.add('ajustee');
        if (dispo / uneLigne >= UNE_LIGNE_MIN) {
            formule.style.fontSize = `${base * (dispo / uneLigne)}px`;
            continue;
        }
        formule.style.whiteSpace = ''; // passe à la ligne
        const coupee = formule.scrollWidth;
        if (coupee > dispo) formule.style.fontSize = `${base * Math.max(TAILLE_MIN, dispo / coupee)}px`;
    }
}

let attente = 0;
const planifier = () => {
    clearTimeout(attente);
    attente = window.setTimeout(() => ajuster(), 60);
};

ajuster();
window.addEventListener('resize', planifier);
document.fonts?.ready.then(planifier);
// bloc <details> ouvert (solution, détail du calcul) : ses formules ont maintenant une largeur
document.addEventListener('toggle', (e) => {
    const cible = e.target as HTMLElement;
    if (cible instanceof HTMLDetailsElement && cible.open) ajuster(cible);
}, true);
