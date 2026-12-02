/**
 * Formules centrées ($$…$$) sans défilement horizontal (après remark-math, avant rehype-katex).
 *
 * 1. Rendu « souple » : KaTeX ne coupe jamais une formule en mode display, mais en mode en ligne
 *    il autorise un retour à la ligne après chaque relation (=, ≤, ≈…) et opérateur (+, −, ×) de
 *    premier niveau. Chaque formule centrée est donc rendue en ligne avec `\displaystyle` (même
 *    aspect : grandes fractions, bornes des sommes au-dessus et en dessous) dans un
 *    <div class="katex-display formule-souple"> centré : une formule longue passe à la ligne.
 * 2. Formules juxtaposées : `A \qquad B \qquad C` (\qquad de premier niveau) est découpée en
 *    plusieurs formules dans un <div class="formules-groupe"> qui passe à la ligne : côte à côte
 *    sur un écran large, empilées sur mobile.
 *
 * Ce qui ne peut pas se couper (grande fraction, \left( … \right), environnement) est réduit par
 * src/scripts/formules.ts ; au-delà, la formule est à réécrire (voir CLAUDE.md).
 */

/** Découpe aux \qquad hors accolades et hors environnements (\begin…\end). */
export function decouper(latex) {
    const morceaux = [];
    let profondeur = 0;
    let environnement = 0;
    let debut = 0;
    for (let i = 0; i < latex.length; i++) {
        const c = latex[i];
        if (c === '\\') {
            if (latex.startsWith('\\begin', i)) environnement++;
            else if (latex.startsWith('\\end', i)) environnement--;
            else if (profondeur === 0 && environnement === 0 && /^\\qquad(?![a-zA-Z])/.test(latex.slice(i))) {
                morceaux.push(latex.slice(debut, i));
                debut = i + '\\qquad'.length;
                i = debut - 1;
                continue;
            }
            i++; // caractère échappé (\{, \\…)
            continue;
        }
        if (c === '{') profondeur++;
        else if (c === '}') profondeur--;
    }
    morceaux.push(latex.slice(debut));
    return morceaux.map((m) => m.trim()).filter(Boolean);
}

/** Une formule centrée qui peut passer à la ligne. */
function formuleSouple(latex) {
    const value = `\\displaystyle ${latex}`;
    return {
        type: 'formuleSouple',
        data: {hName: 'div', hProperties: {className: ['katex-display', 'formule-souple']}},
        children: [{
            type: 'inlineMath',
            value,
            data: {
                hName: 'code',
                hProperties: {className: ['language-math', 'math-inline']},
                hChildren: [{type: 'text', value}],
            },
        }],
    };
}

export default function remarkFormules() {
    const parcourir = (noeud) => {
        if (!noeud.children) return;
        for (let i = 0; i < noeud.children.length; i++) {
            const enfant = noeud.children[i];
            if (enfant.type !== 'math') {
                parcourir(enfant);
                continue;
            }
            const morceaux = decouper(enfant.value);
            noeud.children[i] = morceaux.length < 2
                ? formuleSouple(enfant.value)
                : {
                    type: 'formulesGroupe',
                    data: {hName: 'div', hProperties: {className: ['formules-groupe']}},
                    children: morceaux.map(formuleSouple),
                };
        }
    };
    return (arbre) => parcourir(arbre);
}
