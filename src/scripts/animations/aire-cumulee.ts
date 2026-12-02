/**
 * Théorème fondamental de l'analyse : F(x) = ∫ₐˣ f(t) dt.
 * En haut, l'aire (signée) sous f de a à x ; en bas, la courbe de F, son point (x, F(x))
 * et sa tangente, de pente f(x). Faire glisser x montre que F monte quand f > 0, descend quand f < 0,
 * et que sa pente vaut f(x).
 * params : { f?: 'cos'|'parabole'|'lineaire', x?: number }
 */
import {curseur, echelle, fr, scene, svg, vider, type Cadre} from './outils';

interface Cas {
    nom: string;
    f: (t: number) => number;
    /** Primitive qui s'annule en a. */
    F: (x: number) => number;
    a: number;
    b: number;
}

const CAS: Record<string, Cas> = {
    cos: {nom: 'cos t', f: Math.cos, F: Math.sin, a: 0, b: 2 * Math.PI},
    parabole: {nom: '1 − t²', f: (t) => 1 - t * t, F: (x) => x - x ** 3 / 3 - 2 / 3, a: -2, b: 2},
    lineaire: {nom: 't − 1', f: (t) => t - 1, F: (x) => (x - 1) ** 2 / 2 - 0.5, a: 0, b: 3},
};

export default function (el: HTMLElement, params: Record<string, unknown>) {
    const c: Cadre = {L: 560, H: 360, m: {g: 40, d: 16, h: 12, b: 22}};
    const s = scene(el, c, 'Aire cumulée sous f et courbe de la primitive F');
    const choix = document.createElement('div');
    const controles = document.createElement('div');
    controles.className = 'anim-controles';
    const lecture = document.createElement('p');
    lecture.className = 'anim-lecture';
    lecture.setAttribute('aria-live', 'polite');
    el.append(choix, controles, lecture);
    const calque = svg('g', {}, s);

    let cas = CAS[String(params.f ?? 'cos')] ?? CAS.cos;
    let cx: ReturnType<typeof curseur>;

    choix.className = 'mb-2 flex flex-wrap gap-2';
    choix.setAttribute('role', 'group');
    choix.setAttribute('aria-label', 'Fonction');
    for (const v of Object.values(CAS)) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'bouton !py-1 !text-sm';
        b.textContent = `f(t) = ${v.nom}`;
        b.setAttribute('aria-pressed', String(v === cas));
        b.addEventListener('click', () => {
            choix.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
            cas = v;
            installer(v.a + (v.b - v.a) * 0.6);
        });
        choix.appendChild(b);
    }

    function installer(x: number) {
        controles.replaceChildren();
        const pas = (cas.b - cas.a) / 200;
        cx = curseur(controles, {label: 'x', min: cas.a, max: cas.b, pas, valeur: x, format: (v) => fr(v, 2).replace('-', '−')}, dessiner);
        dessiner();
    }

    // deux panneaux superposés
    const haut = {h: c.m.h, b: 165};
    const bas = {h: 195, b: c.H - c.m.b};

    function courbe(xs: number[], ys: number[], X: (v: number) => number, Y: (v: number) => number, attrs: Record<string, string | number>) {
        let d = '';
        xs.forEach((x, i) => (d += `${i ? 'L' : 'M'} ${X(x)} ${Y(ys[i])} `));
        svg('path', {d, fill: 'none', 'stroke-linejoin': 'round', ...attrs}, calque);
    }

    function dessiner() {
        vider(calque);
        const {f, F, a, b} = cas;
        const x = cx.valeur();
        const N = 240;
        const xs = Array.from({length: N + 1}, (_, i) => a + ((b - a) * i) / N);
        const fs = xs.map(f);
        const Fs = xs.map(F);
        const X = echelle(a, b, c.m.g, c.L - c.m.d);
        const marge = (t: number[]) => {
            const lo = Math.min(0, ...t);
            const hi = Math.max(0, ...t);
            const e = (hi - lo || 1) * 0.12;
            return [lo - e, hi + e];
        };
        const [f0, f1] = marge(fs);
        const [F0, F1] = marge(Fs);
        const Yf = echelle(f0, f1, haut.b, haut.h);
        const YF = echelle(F0, F1, bas.b, bas.h);

        for (const [Y, p, nom] of [
            [Yf, haut, 'f'],
            [YF, bas, 'F'],
        ] as const) {
            svg('line', {x1: c.m.g, x2: c.L - c.m.d, y1: Y(0), y2: Y(0), stroke: 'var(--line-strong)'}, calque);
            svg('line', {x1: X(a), x2: X(a), y1: p.h, y2: p.b, stroke: 'var(--line)'}, calque);
            svg('text', {x: c.m.g - 8, y: p.h + 12, 'text-anchor': 'end', 'font-style': 'italic'}, calque).textContent = nom;
        }

        // aire signée de a à x, découpée selon le signe de f
        const M = 160;
        for (let i = 0; i < M; i++) {
            const t0 = a + ((x - a) * i) / M;
            const t1 = a + ((x - a) * (i + 1)) / M;
            const v = f((t0 + t1) / 2);
            svg('rect', {
                x: Math.min(X(t0), X(t1)),
                width: Math.abs(X(t1) - X(t0)) + 0.4,
                y: Math.min(Yf(0), Yf(v)),
                height: Math.abs(Yf(v) - Yf(0)),
                fill: v >= 0 ? 'var(--accent)' : 'var(--margin)',
                'fill-opacity': 0.3,
            }, calque);
        }
        courbe(xs, fs, X, Yf, {stroke: 'currentColor', 'stroke-width': 2});

        // F et tangente au point x (pente f(x))
        courbe(xs, Fs, X, YF, {stroke: 'var(--accent)', 'stroke-width': 2});
        const dx = (b - a) * 0.12;
        svg('line', {
            x1: X(x - dx), y1: YF(F(x) - f(x) * dx), x2: X(x + dx), y2: YF(F(x) + f(x) * dx),
            stroke: 'var(--ink-2)', 'stroke-width': 1.5, 'stroke-dasharray': '5 3',
        }, calque);
        svg('circle', {cx: X(x), cy: YF(F(x)), r: 4.5, fill: 'var(--accent)'}, calque);

        // repère vertical commun
        svg('line', {x1: X(x), x2: X(x), y1: haut.h, y2: bas.b, stroke: 'var(--ink-3)', 'stroke-dasharray': '2 3'}, calque);
        svg('circle', {cx: X(x), cy: Yf(f(x)), r: 3.5, fill: 'currentColor'}, calque);

        const sens = Math.abs(f(x)) < 1e-3 ? 'F est (localement) plate' : f(x) > 0 ? 'f(x) > 0 : F monte' : 'f(x) < 0 : F descend';
        lecture.textContent = `x = ${fr(x, 2)} · F(x) = aire signée de ${fr(a, 2)} à x ≈ ${fr(F(x), 3)} · pente de F en x = f(x) ≈ ${fr(f(x), 3)} — ${sens}`.replace(/-(?=\d)/g, '−');
    }

    installer(Number(params.x ?? cas.a + (cas.b - cas.a) * 0.6));
}
