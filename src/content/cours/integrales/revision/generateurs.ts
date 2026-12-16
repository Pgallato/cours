/**
 * Questions générées du cours « Maîtriser les intégrales » : chaque appel tire de nouvelles valeurs
 * et recalcule la réponse exacte (fractions réduites) et l'explication.
 * Chargé au build (premier tirage, graine fixe) et dans le navigateur (tirages suivants).
 * Formules en `$…$` (KaTeX) : penser à doubler les antislashs dans les chaînes.
 */
import type {Alea, Generateur, QuestionTiree} from '~/lib/revision';

/* ---------- Fractions exactes ---------- */

const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : Math.abs(a));

export class Fraction {
    readonly n: number;
    readonly d: number;
    constructor(n: number, d = 1) {
        if (d === 0) throw new Error('dénominateur nul');
        const s = d < 0 ? -1 : 1;
        const g = pgcd(n, d) || 1;
        this.n = (s * n) / g;
        this.d = (s * d) / g;
    }
    plus = (f: Fraction | number) => {
        const g = typeof f === 'number' ? new Fraction(f) : f;
        return new Fraction(this.n * g.d + g.n * this.d, this.d * g.d);
    };
    moins = (f: Fraction | number) => this.plus(typeof f === 'number' ? new Fraction(-f) : new Fraction(-f.n, f.d));
    fois = (f: Fraction | number) => {
        const g = typeof f === 'number' ? new Fraction(f) : f;
        return new Fraction(this.n * g.n, this.d * g.d);
    };
    sur = (f: Fraction | number) => {
        const g = typeof f === 'number' ? new Fraction(f) : f;
        return new Fraction(this.n * g.d, this.d * g.n);
    };
    valeur = () => this.n / this.d;
    estEntier = () => this.d === 1;
    /** LaTeX : 3, -\frac{7}{3}. */
    tex = () => (this.d === 1 ? String(this.n) : `${this.n < 0 ? '-' : ''}\\frac{${Math.abs(this.n)}}{${this.d}}`);
    /** Texte : 3, -7/3. */
    texte = () => (this.d === 1 ? String(this.n) : `${this.n}/${this.d}`);
}

const F = (n: number, d = 1) => new Fraction(n, d);

/** Réponses acceptées pour une fraction : « 7/3 », « −7/3 », décimal exact (point ou virgule) ou arrondi à 0,01. */
export function variantesFraction(f: Fraction): string[] {
    const v = new Set<string>([f.texte(), f.texte().replace('-', '−')]);
    if (f.d !== 1) {
        v.add(`(${f.texte()})`);
        if (f.n < 0) v.add(`-(${-f.n}/${f.d})`);
    }
    let d = f.d;
    while (d % 2 === 0) d /= 2;
    while (d % 5 === 0) d /= 5;
    const exact = d === 1;
    const dec = exact ? String(f.valeur()) : f.valeur().toFixed(2);
    for (const x of [dec, dec.replace('-', '−')]) {
        v.add(x);
        v.add(x.replace('.', ','));
    }
    return [...v];
}

/* ---------- Écriture des polynômes ---------- */

/** Monôme c·x^k en LaTeX, avec son signe (premier terme : pas de « + »). */
function monome(c: Fraction | number, k: number, premier: boolean, v = 'x'): string {
    const f = typeof c === 'number' ? F(c) : c;
    if (f.n === 0) return '';
    const signe = f.n < 0 ? (premier ? '-' : ' - ') : premier ? '' : ' + ';
    const abs = F(Math.abs(f.n), f.d);
    const coef = k > 0 && abs.n === 1 && abs.d === 1 ? '' : abs.tex();
    const puiss = k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`;
    return signe + coef + puiss;
}

/** Polynôme en LaTeX à partir des coefficients [c0, c1, c2, …]. */
function poly(coefs: (Fraction | number)[], v = 'x'): string {
    let s = '';
    for (let k = coefs.length - 1; k >= 0; k--) s += monome(coefs[k], k, s === '', v);
    return s || '0';
}

const evalPoly = (coefs: Fraction[], x: Fraction) => coefs.reduceRight((acc, c) => acc.fois(x).plus(c), F(0));
const primitivePoly = (coefs: Fraction[]) => [F(0), ...coefs.map((c, k) => c.sur(k + 1))];

/** QCM : la bonne réponse puis des leurres distincts (réservoir ; 4 propositions affichées), mélangés. */
function qcm(alea: Alea, q: string, bonne: string, leurres: string[], explication: string): QuestionTiree {
    const choix = [bonne];
    for (const l of leurres) if (!choix.includes(l) && choix.length < 9) choix.push(l);
    const ordre = alea.plusieurs(choix.map((_, i) => i), choix.length);
    return {q, choix: ordre.map((i) => choix[i]), bonne: ordre.indexOf(0), explication};
}

const nonNul = (alea: Alea, min: number, max: number) => {
    let v = 0;
    while (v === 0) v = alea.entier(min, max);
    return v;
};

/* ---------- Générateurs ---------- */

export const generateurs: Record<string, Generateur> = {
    /** Primitive d'un monôme a·x^n. */
    'primitive-monome': (a) => {
        const c = a.entier(2, 9);
        const n = a.entier(1, 6);
        const bonne = monome(F(c, n + 1), n + 1, true);
        return qcm(
            a,
            `Quelle est une primitive de $f(x) = ${monome(c, n, true)}$ ?`,
            `$${bonne}$`,
            [
                `$${monome(c * n, n - 1, true) || String(c * n)}$`,
                `$${monome(F(c, n), n + 1, true)}$`,
                `$${monome(F(c, n + 2), n + 1, true)}$`,
                `$${monome(F(c, n + 1), n, true)}$`,
                `$${monome(F(c, n + 1), n + 2, true)}$`,
                `$${monome(F(-c, n + 1), n + 1, true)}$`,
                `$${monome(F(c, n + 1), 1, true).replace(/x$/, '')}x^{-${n + 1}}$`,
            ],
            `On augmente l’exposant de 1 et on divise par le nouvel exposant : $\\int x^{${n}}\\,dx = \\frac{x^{${n + 1}}}{${n + 1}}$, donc $F(x) = ${bonne}$ (à une constante près). Le premier leurre est la **dérivée**.`,
        );
    },

    /** Intégrale d'un polynôme de degré 2 sur un intervalle à bornes entières. */
    'integrale-polynome': (a) => {
        const coefs = [a.entier(-4, 4), a.entier(-4, 4), nonNul(a, -3, 3)].map((x) => F(x));
        const p = a.entier(-2, 1);
        const q = p + a.entier(1, 3);
        const P = primitivePoly(coefs);
        const val = evalPoly(P, F(q)).moins(evalPoly(P, F(p)));
        return {
            q: `Calculer $\\displaystyle\\int_{${p}}^{${q}} \\left(${poly(coefs)}\\right) dx$ (fraction ou décimal).`,
            saisie: variantesFraction(val),
            explication: `Une primitive est $F(x) = ${poly(P)}$. Donc $F(${q}) - F(${p}) = ${evalPoly(P, F(q)).tex()} - \\left(${evalPoly(P, F(p)).tex()}\\right) = ${val.tex()}$.`,
        };
    },

    /** Valeur moyenne d'un polynôme sur [0, c]. */
    'valeur-moyenne': (a) => {
        const coefs = [a.entier(-3, 5), a.entier(-3, 3), nonNul(a, -3, 3)].map((x) => F(x));
        const c = a.entier(1, 4);
        const P = primitivePoly(coefs);
        const I = evalPoly(P, F(c));
        const m = I.sur(c);
        return {
            q: `Quelle est la valeur moyenne de $f(x) = ${poly(coefs)}$ sur $[0\\,;\\,${c}]$ ?`,
            saisie: variantesFraction(m),
            explication: `$\\mu = \\frac{1}{${c} - 0}\\int_0^{${c}} f(x)\\,dx$. Ici $\\int_0^{${c}} f = F(${c}) - F(0) = ${I.tex()}$ avec $F(x) = ${poly(P)}$, donc $\\mu = \\frac{${I.tex()}}{${c}} = ${m.tex()}$.`,
        };
    },

    /** Reconnaître une forme u'/u, u'·e^u ou u'·u^n. */
    'reconnaitre-forme': (a) => {
        const k = a.entier(1, 9);
        const m = a.entier(2, 9);
        const n = a.entier(2, 5);
        const forme = a.parmi(['ln', 'exp', 'puissance'] as const);
        const u = a.parmi([
            {u: `x^2 + ${k}`, du: '2x'},
            {u: `x^3 + ${k}`, du: '3x^2'},
            {u: `e^x + ${k}`, du: 'e^x'},
            {u: `${m}x + 1`, du: String(m)},
        ]);
        let integrande: string;
        let bonne: string;
        let leurres: string[];
        let nom: string;
        if (forme === 'ln') {
            integrande = `\\frac{${u.du}}{${u.u}}`;
            bonne = `\\ln\\left|${u.u}\\right|`;
            leurres = [
                `\\frac{1}{${u.u}}`,
                `\\ln(${u.du})`,
                `-\\frac{1}{(${u.u})^2}`,
                `${u.du}\\,\\ln\\left|${u.u}\\right|`,
                `\\frac{\\ln\\left|${u.u}\\right|}{${u.du}}`,
                `-\\ln\\left|${u.u}\\right|`,
            ];
            nom = `$\\frac{u'}{u}$ avec $u = ${u.u}$, de primitive $\\ln|u|$`;
        } else if (forme === 'exp') {
            integrande = `${u.du}\\,e^{${u.u}}`;
            bonne = `e^{${u.u}}`;
            leurres = [
                `${u.du}\\,e^{${u.u}}`,
                `\\frac{e^{${u.u}}}{${u.u}}`,
                `e^{${u.du}}`,
                `\\frac{e^{${u.u}}}{${u.du}}`,
                `\\frac{e^{${u.u} + 1}}{${u.u} + 1}`,
                `-e^{${u.u}}`,
            ];
            nom = `$u'e^u$ avec $u = ${u.u}$`;
        } else {
            integrande = `${u.du}\\,(${u.u})^{${n}}`;
            bonne = `\\frac{(${u.u})^{${n + 1}}}{${n + 1}}`;
            const pu = (e: number) => (e === 1 ? `(${u.u})` : `(${u.u})^{${e}}`);
            leurres = [
                pu(n + 1),
                `${n}\\,${pu(n - 1)}`,
                `\\frac{${pu(n + 1)}}{${n}}`,
                `${u.du}\\,\\frac{${pu(n + 1)}}{${n + 1}}`,
                `\\frac{${pu(n + 2)}}{${n + 2}}`,
                `\\frac{${pu(n + 1)}}{${n + 2}}`,
                `-\\frac{${pu(n + 1)}}{${n + 1}}`,
            ];
            nom = `$u'u^{${n}}$ avec $u = ${u.u}$, de primitive $\\frac{u^{${n + 1}}}{${n + 1}}$`;
        }
        return qcm(
            a,
            `Quelle est une primitive de $${integrande}$ ?`,
            `$${bonne}$`,
            leurres.map((l) => `$${l}$`),
            `C’est la forme ${nom} (la dérivée de $u$ est $${u.du}$). Vérification : on dérive la réponse et on retrouve l’intégrande.`,
        );
    },

    /** Dérivée d'une intégrale dont la borne supérieure dépend de x : G'(x) = u'(x)·f(u(x)). */
    'derivee-borne-variable': (a) => {
        const f = a.parmi([
            {f: (t: string) => `e^{${t}}`, nom: 'e^{t}'},
            {f: (t: string) => `\\sin(${t})`, nom: '\\sin t'},
            {f: (t: string) => `\\frac{1}{1 + (${t})^2}`, nom: '\\frac{1}{1+t^2}'},
            {f: (t: string) => `\\sqrt{1 + (${t})^4}`, nom: '\\sqrt{1+t^4}'},
        ]);
        const k = a.entier(2, 5);
        const u = a.parmi([
            {u: 'x^2', du: '2x'},
            {u: `${k}x`, du: String(k)},
            {u: 'x^3', du: '3x^2'},
        ]);
        const fu = f.f(u.u);
        return qcm(
            a,
            `Soit $G(x) = \\displaystyle\\int_0^{${u.u}} ${f.nom}\\,dt$. Que vaut $G'(x)$ ?`,
            `$${u.du}\\,${fu}$`,
            [
                `$${fu}$`,
                `$${u.du}\\,${f.f('x')}$`,
                `$${f.f('x')}$`,
                `$\\dfrac{${fu}}{${u.du}}$`,
                `$${fu} - ${f.f('0')}$`,
                `$${u.u}\\,${fu}$`,
                `$-${u.du}\\,${fu}$`,
            ],
            `Si $F$ est une primitive de $t \\mapsto ${f.nom}$, alors $G(x) = F(${u.u}) - F(0)$ et, par dérivation d’une composée, $G'(x) = (${u.u})' \\cdot F'(${u.u}) = ${u.du}\\,${fu}$.`,
        );
    },

    /** Nouvelles bornes et dx après un changement de variable affine. */
    'bornes-changement': (a) => {
        const m = a.entier(2, 5);
        const p = a.entier(-3, 3);
        const x0 = a.entier(0, 2);
        const x1 = x0 + a.entier(1, 3);
        const t0 = m * x0 + p;
        const t1 = m * x1 + p;
        const tp = p === 0 ? `${m}x` : `${m}x ${p > 0 ? '+' : '-'} ${Math.abs(p)}`;
        return qcm(
            a,
            `Dans $\\displaystyle\\int_{${x0}}^{${x1}} \\cos(${tp})\\,dx$, on pose $t = ${tp}$. Que devient l’intégrale ?`,
            `$\\displaystyle\\frac{1}{${m}}\\int_{${t0}}^{${t1}} \\cos t\\,dt$`,
            [
                `$\\displaystyle\\frac{1}{${m}}\\int_{${x0}}^{${x1}} \\cos t\\,dt$`,
                `$\\displaystyle${m}\\int_{${t0}}^{${t1}} \\cos t\\,dt$`,
                `$\\displaystyle\\int_{${t0}}^{${t1}} \\cos t\\,dt$`,
                `$\\displaystyle\\frac{1}{${m}}\\int_{${t1}}^{${t0}} \\cos t\\,dt$`,
                `$\\displaystyle${m}\\int_{${x0}}^{${x1}} \\cos t\\,dt$`,
                `$\\displaystyle\\frac{1}{${m}}\\int_{${m * x0}}^{${m * x1}} \\cos t\\,dt$`,
                `$\\displaystyle-\\frac{1}{${m}}\\int_{${t0}}^{${t1}} \\cos t\\,dt$`,
                `$\\displaystyle\\frac{1}{${m}}\\int_{${t0}}^{${t1}} \\cos(${m}t)\\,dt$`,
            ],
            `$dt = ${m}\\,dx$ donc $dx = \\frac{dt}{${m}}$ ; et les bornes suivent : $x = ${x0} \\Rightarrow t = ${t0}$, $x = ${x1} \\Rightarrow t = ${t1}$.`,
        );
    },

    /** Primitive de x·e^{kx} par parties. */
    'ipp-x-exp': (a) => {
        const k = a.entier(2, 5);
        const bonne = `\\left(\\frac{x}{${k}} - \\frac{1}{${k * k}}\\right)e^{${k}x}`;
        return qcm(
            a,
            `Par parties, quelle est une primitive de $x\\,e^{${k}x}$ ?`,
            `$${bonne}$`,
            [
                `$\\left(\\frac{x}{${k}} + \\frac{1}{${k * k}}\\right)e^{${k}x}$`,
                `$\\frac{x^2}{2}\\,\\frac{e^{${k}x}}{${k}}$`,
                `$(x - 1)\\,e^{${k}x}$`,
                `$\\left(\\frac{x}{${k}} - \\frac{1}{${k}}\\right)e^{${k}x}$`,
                `$\\left(\\frac{1}{${k * k}} - \\frac{x}{${k}}\\right)e^{${k}x}$`,
                `$\\left(\\frac{x}{${k}} - \\frac{1}{${k * k}}\\right)e^{-${k}x}$`,
                `$\\left(\\frac{x^2}{2} - \\frac{x}{${k * k}}\\right)e^{${k}x}$`,
                `$\\left(x - \\frac{1}{${k}}\\right)e^{${k}x}$`,
            ],
            `$u = x$, $v' = e^{${k}x}$, donc $u' = 1$, $v = \\frac{e^{${k}x}}{${k}}$ : $\\int x e^{${k}x}dx = \\frac{x e^{${k}x}}{${k}} - \\int \\frac{e^{${k}x}}{${k}}dx = \\frac{x e^{${k}x}}{${k}} - \\frac{e^{${k}x}}{${k * k}}$.`,
        );
    },

    /** Coefficient d'une décomposition en éléments simples à deux pôles simples. */
    'elements-simples': (a) => {
        const p = a.entier(-3, 3);
        let q = p;
        while (q === p) q = a.entier(-3, 3);
        const A = nonNul(a, -4, 4);
        const B = nonNul(a, -4, 4);
        // A/(x−p) + B/(x−q) = ((A+B)x − Aq − Bp) / ((x−p)(x−q))
        const num = poly([F(-A * q - B * p), F(A + B)]);
        const fac = (r: number) => (r === 0 ? 'x' : `(x ${r > 0 ? '-' : '+'} ${Math.abs(r)})`);
        const den = `${fac(p)}${fac(q)}`;
        const qui = a.parmi(['A', 'B'] as const);
        const rep = qui === 'A' ? A : B;
        const pole = qui === 'A' ? p : q;
        return {
            q: `On écrit $\\dfrac{${num}}{${den}} = \\dfrac{A}{${fac(p).replace(/[()]/g, '')}} + \\dfrac{B}{${fac(q).replace(/[()]/g, '')}}$. Que vaut $${qui}$ ?`,
            saisie: [String(rep), String(rep).replace('-', '−')],
            explication: `Méthode du « cache » : on multiplie par $${fac(pole).replace(/[()]/g, '')}$ puis on pose $x = ${pole}$. On trouve $A = ${A}$ et $B = ${B}$ ; vérification : $A(x ${q > 0 ? '-' : '+'} ${Math.abs(q)}) + B(x ${p > 0 ? '-' : '+'} ${Math.abs(p)}) = ${num}$.`.replace(/\(x [+-] 0\)/g, 'x'),
        };
    },

    /** Convergence de ∫₁^∞ dt/t^α. */
    'riemann-infini': (a) => {
        const alpha = a.parmi([F(1, 2), F(1), F(3, 2), F(2), F(3), F(4), F(5, 2), F(1, 3)]);
        const converge = alpha.valeur() > 1;
        const valeur = converge ? F(1).sur(alpha.moins(1)) : null;
        const vaut = (f: Fraction) => `Converge et vaut $${f.tex()}$`;
        const bonne = converge ? vaut(valeur!) : 'Diverge vers $+\\infty$';
        // Leurres : formule de Riemann en 0, oubli du « − 1 », primitive mal évaluée, mauvais côté de 1…
        const autres = converge
            ? [
                  'Diverge : la primitive tend vers $+\\infty$',
                  vaut(F(1).sur(alpha)),
                  vaut(F(1).sur(alpha.plus(1))),
                  vaut(alpha.sur(alpha.moins(1))),
                  vaut(F(1).sur(F(1).moins(alpha))),
                  vaut(alpha.moins(1)),
                  vaut(F(1).sur(alpha.moins(1)).fois(2)),
              ]
            : [
                  vaut(F(1)),
                  vaut(F(0)),
                  vaut(F(1).sur(alpha.plus(1))),
                  ...(alpha.valeur() === 1 ? ['Converge et vaut $\\ln 2$', 'Converge et vaut $\\frac{\\pi}{2}$'] : [vaut(F(1).sur(alpha)), vaut(F(1).sur(F(1).moins(alpha))), vaut(alpha.sur(F(1).moins(alpha))), vaut(alpha), vaut(F(1).sur(alpha.moins(1)))]),
                  'Diverge vers $-\\infty$',
              ];
        return qcm(
            a,
            `Nature de $\\displaystyle\\int_1^{+\\infty} \\frac{dt}{t^{${alpha.tex()}}}$ ?`,
            bonne,
            autres,
            converge
                ? `$\\alpha = ${alpha.tex()} > 1$ : converge, et $\\int_1^{X} t^{-\\alpha}dt = \\frac{1 - X^{1-\\alpha}}{\\alpha - 1} \\to \\frac{1}{\\alpha - 1} = ${valeur!.tex()}$.`
                : `$\\alpha = ${alpha.tex()} \\le 1$ : en $+\\infty$, $\\int \\frac{dt}{t^\\alpha}$ converge **seulement si** $\\alpha > 1$. Ici la primitive tend vers $+\\infty$.`,
        );
    },

    /** Somme de Riemann à gauche, pas 1. */
    'somme-gauche': (a) => {
        const coefs = [a.entier(0, 4), a.entier(-2, 3), a.entier(1, 2)].map((x) => F(x));
        const n = a.entier(3, 4);
        let S = F(0);
        const termes: string[] = [];
        for (let k = 0; k < n; k++) {
            const v = evalPoly(coefs, F(k));
            S = S.plus(v);
            termes.push(v.tex());
        }
        const P = primitivePoly(coefs);
        const exact = evalPoly(P, F(n));
        return {
            q: `On approche $\\displaystyle\\int_0^{${n}} \\left(${poly(coefs)}\\right)dx$ par la méthode des rectangles à gauche avec ${n} rectangles de largeur 1. Quelle valeur obtient-on ?`,
            saisie: variantesFraction(S),
            explication: `Hauteurs $f(0), \\dots, f(${n - 1})$ : $${termes.join(' + ')} = ${S.tex()}$ (largeur 1). Valeur exacte : $${exact.tex()}$, que la méthode ${exact.valeur() > S.valeur() ? 'sous-estime' : exact.valeur() < S.valeur() ? 'surestime' : 'retrouve'} ici.`,
        };
    },
};
