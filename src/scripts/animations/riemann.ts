/**
 * Sommes de Riemann : rectangles (gauche, droite, milieu) ou trapèzes sous une courbe,
 * comparés à la valeur exacte de l'intégrale. On voit l'écart fondre quand n augmente.
 * params : { f?: 'x2'|'sin'|'exp'|'inv'|'racine'|'cubique', n?: number, methode?: 'gauche'|'droite'|'milieu'|'trapezes' }
 */
import {curseur, echelle, fr, scene, svg, vider, type Cadre} from './outils';

interface Fonction {
    nom: string;
    f: (x: number) => number;
    a: number;
    b: number;
    exact: number;
    /** Écriture de l'intégrale exacte, pour la lecture. */
    texte: string;
}

const FONCTIONS: Record<string, Fonction> = {
    x2: {nom: 'x²', f: (x) => x * x, a: 0, b: 1, exact: 1 / 3, texte: '∫₀¹ x² dx = 1/3'},
    sin: {nom: 'sin x', f: Math.sin, a: 0, b: Math.PI, exact: 2, texte: '∫₀^π sin x dx = 2'},
    exp: {nom: 'eˣ', f: Math.exp, a: 0, b: 1, exact: Math.E - 1, texte: '∫₀¹ eˣ dx = e − 1'},
    inv: {nom: '1/x', f: (x) => 1 / x, a: 1, b: 4, exact: Math.log(4), texte: '∫₁⁴ dx/x = ln 4'},
    racine: {nom: '√x', f: Math.sqrt, a: 0, b: 4, exact: 16 / 3, texte: '∫₀⁴ √x dx = 16/3'},
    cubique: {nom: 'x³ − 3x', f: (x) => x ** 3 - 3 * x, a: -1, b: 2, exact: -0.75, texte: '∫₋₁² (x³ − 3x) dx = −3/4'},
};

const METHODES = {
    gauche: 'Rectangles à gauche',
    droite: 'Rectangles à droite',
    milieu: 'Point milieu',
    trapezes: 'Trapèzes',
} as const;
type Methode = keyof typeof METHODES;

export default function (el: HTMLElement, params: Record<string, unknown>) {
    const c: Cadre = {L: 560, H: 300, m: {g: 36, d: 16, h: 14, b: 26}};
    const s = scene(el, c, 'Somme de Riemann : aire approchée par des rectangles sous une courbe');
    const choixF = document.createElement('div');
    const choixM = document.createElement('div');
    const controles = document.createElement('div');
    controles.className = 'anim-controles';
    const lecture = document.createElement('p');
    lecture.className = 'anim-lecture';
    lecture.setAttribute('aria-live', 'polite');
    el.append(choixF, choixM, controles, lecture);
    const calque = svg('g', {}, s);

    let fn = FONCTIONS[String(params.f ?? 'x2')] ?? FONCTIONS.x2;
    const m0 = String(params.methode ?? 'gauche');
    let methode: Methode = m0 in METHODES ? (m0 as Methode) : 'gauche';

    function groupe(zone: HTMLElement, label: string, entrees: [string, string][], actif: string, choisir: (k: string) => void) {
        zone.className = 'mb-2 flex flex-wrap gap-2';
        zone.setAttribute('role', 'group');
        zone.setAttribute('aria-label', label);
        for (const [k, t] of entrees) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'bouton !py-1 !text-sm';
            b.textContent = t;
            b.dataset.k = k;
            b.setAttribute('aria-pressed', String(k === actif));
            b.addEventListener('click', () => {
                zone.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
                choisir(k);
                dessiner();
            });
            zone.appendChild(b);
        }
    }

    groupe(choixF, 'Fonction', Object.entries(FONCTIONS).map(([k, v]) => [k, `f(x) = ${v.nom}`]), Object.keys(FONCTIONS).find((k) => FONCTIONS[k] === fn)!, (k) => (fn = FONCTIONS[k]));
    groupe(choixM, 'Méthode', Object.entries(METHODES), methode, (k) => (methode = k as Methode));
    const nb = curseur(controles, {label: 'n (subdivisions)', min: 1, max: 60, pas: 1, valeur: Math.min(60, Math.max(1, Number(params.n ?? 4)))}, dessiner);

    function somme(n: number): number {
        const {f, a, b} = fn;
        const h = (b - a) / n;
        let S = 0;
        for (let k = 0; k < n; k++) {
            const x0 = a + k * h;
            const x1 = x0 + h;
            if (methode === 'gauche') S += f(x0);
            else if (methode === 'droite') S += f(x1);
            else if (methode === 'milieu') S += f((x0 + x1) / 2);
            else S += (f(x0) + f(x1)) / 2;
        }
        return S * h;
    }

    function dessiner() {
        vider(calque);
        const n = nb.valeur();
        const {f, a, b} = fn;
        const N = 300;
        const xs = Array.from({length: N + 1}, (_, i) => a + ((b - a) * i) / N);
        const ys = xs.map(f);
        const yMin = Math.min(0, ...ys) * 1.12;
        const yMax = Math.max(0, ...ys) * 1.12;
        const X = echelle(a, b, c.m.g, c.L - c.m.d);
        const Y = echelle(yMin, yMax, c.H - c.m.b, c.m.h);
        const y0 = Y(0);

        // axes
        svg('line', {x1: c.m.g, x2: c.L - c.m.d, y1: y0, y2: y0, stroke: 'var(--line-strong)'}, calque);
        for (const [v, t] of [
            [a, fr(a, 2)],
            [b, fn === FONCTIONS.sin ? 'π' : fr(b, 2)],
        ] as const) {
            svg('line', {x1: X(v), x2: X(v), y1: y0 - 3, y2: y0 + 3, stroke: 'var(--line-strong)'}, calque);
            svg('text', {x: X(v), y: y0 + 16, 'text-anchor': 'middle'}, calque).textContent = String(t).replace('-', '−');
        }

        // rectangles / trapèzes (aire signée : couleur différente sous l'axe)
        const h = (b - a) / n;
        for (let k = 0; k < n; k++) {
            const x0 = a + k * h;
            const x1 = x0 + h;
            let d: string;
            let hauteur: number;
            if (methode === 'trapezes') {
                d = `M ${X(x0)} ${y0} L ${X(x0)} ${Y(f(x0))} L ${X(x1)} ${Y(f(x1))} L ${X(x1)} ${y0} Z`;
                hauteur = (f(x0) + f(x1)) / 2;
            } else {
                hauteur = methode === 'gauche' ? f(x0) : methode === 'droite' ? f(x1) : f((x0 + x1) / 2);
                d = `M ${X(x0)} ${y0} L ${X(x0)} ${Y(hauteur)} L ${X(x1)} ${Y(hauteur)} L ${X(x1)} ${y0} Z`;
            }
            svg('path', {
                d,
                fill: hauteur >= 0 ? 'var(--accent)' : 'var(--margin)',
                'fill-opacity': 0.25,
                stroke: hauteur >= 0 ? 'var(--accent)' : 'var(--margin)',
                'stroke-width': n > 30 ? 0.5 : 1,
            }, calque);
            if (methode === 'milieu' && n <= 30) {
                const xm = (x0 + x1) / 2;
                svg('circle', {cx: X(xm), cy: Y(f(xm)), r: 2.5, fill: 'currentColor'}, calque);
            }
        }

        // courbe
        let d = '';
        xs.forEach((x, i) => (d += `${i ? 'L' : 'M'} ${X(x)} ${Y(ys[i])} `));
        svg('path', {d, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round'}, calque);

        const S = somme(n);
        const ecart = S - fn.exact;
        lecture.textContent = `${METHODES[methode]}, n = ${n} : somme ≈ ${fr(S, 5)} · valeur exacte ${fn.texte} ≈ ${fr(fn.exact, 5)} · écart ≈ ${fr(ecart, 5).replace('-', '−')}`;
    }

    dessiner();
}
