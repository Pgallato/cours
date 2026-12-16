/**
 * Bascule D à sortie trois états (SN74HC574) : on déroule les instants un par un et la ligne
 * correspondante de la table de fonctionnement est surlignée.
 */
import {scene, svg, vider} from './outils';
import {sequenceur, zones} from './sequenceur';

interface Instant {
    oe: 'L' | 'H';
    clk: 'L' | 'H' | '↑';
    d: '0' | '1';
    memoire: '0' | '1';
    ligne: number;
    note: string;
}

const INSTANTS: Instant[] = [
    {oe: 'L', clk: 'L', d: '1', memoire: '0', ligne: 2, note: 'Pas de front : D est ignoré, Q garde sa valeur 0.'},
    {oe: 'L', clk: '↑', d: '1', memoire: '1', ligne: 0, note: 'Front montant avec D = 1 : la bascule mémorise 1.'},
    {oe: 'L', clk: 'H', d: '0', memoire: '1', ligne: 2, note: 'D passe à 0, mais sans front : Q reste à 1.'},
    {oe: 'L', clk: 'L', d: '0', memoire: '1', ligne: 2, note: 'Le front descendant ne compte pas : Q reste à 1.'},
    {oe: 'L', clk: '↑', d: '0', memoire: '0', ligne: 1, note: 'Nouveau front montant avec D = 0 : la bascule mémorise 0.'},
    {oe: 'H', clk: 'L', d: '0', memoire: '0', ligne: 3, note: 'OE passe à H : la sortie est en haute impédance (Z), la valeur reste mémorisée.'},
];

/** Colonnes OE, CLK, D, Q de la table de fonctionnement. */
const TABLE = [
    ['L', '↑', 'H', 'H'],
    ['L', '↑', 'L', 'L'],
    ['L', 'H ou L', 'X', 'Q0'],
    ['H', 'X', 'X', 'Z'],
];

export default function (el: HTMLElement) {
    const s = scene(el, {L: 360, H: 270, m: {g: 0, d: 0, h: 0, b: 0}}, 'Bascule D et sa table de fonctionnement');
    const {controles, lecture} = zones(el);
    const calque = svg('g', {}, s);

    function texte(x: number, y: number, contenu: string, style = '', ancre = 'middle') {
        const t = svg('text', {x, y, 'text-anchor': ancre, style: `font-size:13px;${style}`}, calque);
        t.textContent = contenu;
        return t;
    }

    function fil(x1: number, y: number, x2: number, actif: boolean) {
        svg('line', {x1, y1: y, x2, y2: y, stroke: actif ? 'var(--accent)' : 'currentColor', 'stroke-width': actif ? 3 : 1.4}, calque);
    }

    /** Barre de complémentation au-dessus d'un nom de broche. */
    function barre(x: number, y: number, l: number) {
        svg('line', {x1: x - l / 2, y1: y, x2: x + l / 2, y2: y, stroke: 'currentColor', 'stroke-width': 1.2}, calque);
    }

    function dessiner(i: number) {
        vider(calque);
        const e = i === 0 ? null : INSTANTS[i - 1];
        const q = !e ? '0' : e.oe === 'H' ? 'Z' : e.memoire;

        // la bascule et ses broches
        svg('rect', {x: 130, y: 10, width: 100, height: 92, rx: 4, fill: 'var(--paper-2)', stroke: 'currentColor'}, calque);
        fil(60, 32, 130, e?.d === '1');
        fil(60, 80, 130, e?.clk === 'H' || e?.clk === '↑');
        fil(230, 32, 300, q === '1');
        if (q === 'Z') svg('rect', {x: 255, y: 24, width: 18, height: 16, fill: 'var(--paper)'}, calque); // fil coupé
        svg('path', {d: 'M130 73 L141 80 L130 87', fill: 'none', stroke: 'currentColor'}, calque);
        svg('line', {x1: 180, y1: 102, x2: 180, y2: 120, stroke: 'currentColor'}, calque);
        texte(142, 37, 'D');
        texte(218, 37, 'Q');
        texte(180, 97, 'OE');
        barre(180, 85, 18);
        texte(52, 37, `D = ${e?.d ?? '?'}`, '', 'end');
        texte(52, 85, `CLK ${e?.clk ?? '?'}`, e?.clk === '↑' ? 'fill:var(--accent);font-weight:700' : '', 'end');
        texte(308, 37, `Q = ${q}`, 'font-weight:700', 'start');
        texte(188, 118, `= ${e?.oe ?? '?'}`, '', 'start');
        texte(180, 62, `mémoire : ${e?.memoire ?? '0'}`, 'font-size:11px;fill:var(--ink-2)');

        // la table de fonctionnement, ligne active surlignée
        const colonnes = [60, 140, 220, 300];
        if (e) svg('rect', {x: 20, y: 156 + e.ligne * 27, width: 320, height: 25, rx: 4, fill: 'var(--accent)', 'fill-opacity': 0.22, stroke: 'var(--accent)'}, calque);
        ['OE', 'CLK', 'D', 'Q'].forEach((nom, k) => texte(colonnes[k], 146, nom, 'font-weight:700'));
        barre(colonnes[0], 134, 18);
        svg('line', {x1: 20, y1: 152, x2: 340, y2: 152, stroke: 'currentColor', 'stroke-opacity': 0.4}, calque);
        TABLE.forEach((ligne, n) => ligne.forEach((v, k) => texte(colonnes[k], 173 + n * 27, v === 'Q0' ? 'Q₀' : v)));
    }

    const decrire = (i: number) =>
        i === 0 ? 'Au départ, Q = 0. Appuyez sur « Lire ».' : `Instant ${i} — ${INSTANTS[i - 1].note}`;

    sequenceur(controles, lecture, {nb: () => INSTANTS.length, dessiner, decrire, depart: 'debut', duree: 1400});
}
