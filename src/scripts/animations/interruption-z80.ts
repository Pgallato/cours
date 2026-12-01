/**
 * Simulateur interactif du programme d'interruption Z80 (mode 1) : JP 0100H, routine IT_MODE1 en 38h
 * (IN A,(01H) · OUT (02H),A · EI · RETI), puis boucle d'affichage de 5 octets sur le port 02h,
 * IM 1, EI et attente en L4: JP L4.
 *
 * Le code machine est réellement décodé et exécuté (registres, indicateur Z, IFF, pile en mémoire,
 * ports). L'utilisateur avance instruction par instruction (ou en lecture continue), règle l'octet
 * présent sur le port d'entrée 01h (8 interrupteurs) et tire la ligne INT/ quand il le souhaite :
 * la demande reste en attente tant que les interruptions sont interdites (DI au reset, pendant la
 * routine, et pendant l'instruction qui suit EI), puis le Z80 empile le PC et saute en 0038h.
 * params : { port1?: number } — octet initial sur le port d'entrée 01h (défaut 5Ah).
 */
import {bouton, zones} from './sequenceur';

/* ---------- Programme ---------- */

interface Ligne {
    adr?: number;
    octets?: number[];
    etiquette?: string;
    texte: string;
    directive?: boolean;
}

const LIGNES: Ligne[] = [
    {texte: '.ORG 00H', directive: true},
    {adr: 0x0000, octets: [0xc3, 0x00, 0x01], texte: 'JP 0100H'},
    {texte: '.ORG 38H', directive: true},
    {adr: 0x0038, octets: [0xdb, 0x01], etiquette: 'IT_MODE1', texte: 'IN A,(01H)'},
    {adr: 0x003a, octets: [0xd3, 0x02], texte: 'OUT (02H),A'},
    {adr: 0x003c, octets: [0xfb], texte: 'EI'},
    {adr: 0x003d, octets: [0xed, 0x4d], texte: 'RETI'},
    {texte: '.ORG 0100H', directive: true},
    {adr: 0x0100, octets: [0xc3, 0x08, 0x01], texte: 'JP L1'},
    {adr: 0x0103, octets: [0x0a, 0x0b, 0x0c, 0x0d, 0x0e], etiquette: 'L2', texte: '.DB ×5', directive: true},
    {adr: 0x0108, octets: [0x16, 0x05], etiquette: 'L1', texte: 'LD D,05H'},
    {adr: 0x010a, octets: [0x01, 0x03, 0x01], texte: 'LD BC,L2'},
    {adr: 0x010d, octets: [0x0a], etiquette: 'L3', texte: 'LD A,(BC)'},
    {adr: 0x010e, octets: [0xd3, 0x02], texte: 'OUT (02H),A'},
    {adr: 0x0110, octets: [0x03], texte: 'INC BC'},
    {adr: 0x0111, octets: [0x15], texte: 'DEC D'},
    {adr: 0x0112, octets: [0xc2, 0x0d, 0x01], texte: 'JP NZ,L3'},
    {adr: 0x0115, octets: [0xed, 0x56], texte: 'IM 1'},
    {adr: 0x0117, octets: [0xfb], texte: 'EI'},
    {adr: 0x0118, octets: [0xc3, 0x18, 0x01], etiquette: 'L4', texte: 'JP L4'},
];

const ROM = new Uint8Array(0x200);
for (const l of LIGNES) l.octets?.forEach((o, k) => (ROM[l.adr! + k] = o));

const L2 = 0x0103;
const L4 = 0x0118;

/* ---------- État du Z80 ---------- */

interface Sortie {
    v: number;
    it: boolean;
}

interface Etat {
    pc: number;
    sp: number;
    a: number | null;
    bc: number | null;
    d: number | null;
    z: boolean | null;
    iff: boolean;
    im: number;
    /** EI vient d'être exécutée : pas d'interruption acceptée avant la fin de l'instruction suivante. */
    apresEI: boolean;
    /** Ligne INT/ tirée à 0 par le périphérique (demande en attente). */
    int: boolean;
    pile: Record<number, number>;
    sorties: Sortie[];
    n: number;
    /** Registres modifiés par la dernière étape (surbrillance). */
    modifies: string[];
    /** Adresse de l'instruction qui vient d'être exécutée. */
    derniere: number | null;
    note: string;
    evenement: 'it' | 'reti' | null;
}

const h2 = (v: number | null) => (v === null ? '??' : v.toString(16).toUpperCase().padStart(2, '0'));
const h4 = (v: number | null) => (v === null ? '????' : v.toString(16).toUpperCase().padStart(4, '0'));

function etatInitial(): Etat {
    return {
        pc: 0, sp: 0xffff, a: null, bc: null, d: null, z: null, iff: false, im: 0, apresEI: false, int: false,
        pile: {}, sorties: [], n: 0, modifies: [], derniere: null, evenement: null,
        note: 'Reset : PC = 0000h, SP = FFFFh, interruptions interdites (IFF = 0), mode 0. Les autres registres ont un contenu inconnu.',
    };
}

const dansRoutine = (pc: number) => pc >= 0x38 && pc < 0x40;

function lire(adr: number, e: Etat) {
    if (adr in e.pile) return e.pile[adr];
    return adr < ROM.length ? ROM[adr] : 0;
}

/** Exécute une étape : prise en compte d'une interruption, ou une instruction. Renvoie le nouvel état. */
function pas(prec: Etat, port1: number): Etat {
    const e: Etat = {...prec, pile: {...prec.pile}, sorties: [...prec.sorties], modifies: [], evenement: null};

    if (e.int && e.iff && !e.apresEI) {
        const ret = e.pc;
        e.sp = (e.sp - 1) & 0xffff;
        e.pile[e.sp] = ret >> 8;
        e.sp = (e.sp - 1) & 0xffff;
        e.pile[e.sp] = ret & 0xff;
        e.iff = false;
        e.int = false;
        e.pc = 0x38;
        e.derniere = null;
        e.evenement = 'it';
        e.modifies = ['pc', 'sp', 'iff', 'pile'];
        e.note = `Interruption acceptée : l’instruction en cours est terminée ; le Z80 empile l’adresse de retour ${h4(ret)}h (SP = ${h4(e.sp)}h), interdit les IT (IFF = 0) et fait l’équivalent de CALL 38h : PC = 0038h.`;
        return e;
    }

    const adr = e.pc;
    const op = lire(adr, e);
    const n8 = lire(adr + 1, e);
    const nn = lire(adr + 1, e) | (lire(adr + 2, e) << 8);
    const etaitApresEI = e.apresEI;
    e.apresEI = false;
    e.derniere = adr;
    e.n++;
    const it = dansRoutine(adr);
    let note = '';
    switch (op) {
        case 0xc3:
            e.pc = nn;
            e.modifies = ['pc'];
            note = nn === adr ? `JP ${h4(nn)}h saute sur elle-même : le programme attend (boucle infinie).` : `JP ${h4(nn)}h : PC ← ${h4(nn)}h.`;
            break;
        case 0xc2:
            e.pc = e.z ? adr + 3 : nn;
            e.modifies = ['pc'];
            note = e.z
                ? `JP NZ,L3 : Z = 1 (D vaut 0), le saut n’a pas lieu ; on passe à ${h4(e.pc)}h.`
                : `JP NZ,L3 : Z = 0 (D = ${h2(e.d)}h ≠ 0), on reboucle en L3 (${h4(nn)}h).`;
            break;
        case 0xdb:
            e.a = port1;
            e.pc = adr + 2;
            e.modifies = ['a', 'p1'];
            note = `IN A,(01H) : lecture du port d’entrée 01h → A = ${h2(port1)}h.`;
            break;
        case 0xd3:
            e.sorties.push({v: e.a ?? 0, it});
            e.pc = adr + 2;
            e.modifies = ['p2'];
            note = `OUT (02H),A : ${h2(e.a)}h est envoyé sur le port de sortie 02h${it ? ' (par la routine d’interruption)' : ''}.`;
            break;
        case 0xfb:
            e.iff = true;
            e.apresEI = true;
            e.pc = adr + 1;
            e.modifies = ['iff'];
            note = 'EI : les interruptions sont autorisées (IFF = 1), à partir de la fin de l’instruction suivante.';
            break;
        case 0xed: {
            if (n8 === 0x56) {
                e.im = 1;
                e.pc = adr + 2;
                e.modifies = ['im'];
                note = 'IM 1 : mode d’interruption 1, une IT provoquera un CALL 38h.';
            } else {
                const l = lire(e.sp, e);
                const hh = lire(e.sp + 1, e);
                e.sp = (e.sp + 2) & 0xffff;
                e.pc = l | (hh << 8);
                e.evenement = 'reti';
                e.modifies = ['pc', 'sp', 'pile'];
                note = `RETI : dépile l’adresse de retour ${h4(e.pc)}h (SP = ${h4(e.sp)}h) ; le programme principal reprend là où il avait été interrompu.`;
            }
            break;
        }
        case 0x16:
            e.d = n8;
            e.pc = adr + 2;
            e.modifies = ['d'];
            note = `LD D,05H : D = 05h, compteur des 5 tours de boucle.`;
            break;
        case 0x01:
            e.bc = nn;
            e.pc = adr + 3;
            e.modifies = ['bc'];
            note = `LD BC,L2 : BC = ${h4(nn)}h, adresse du tableau L2.`;
            break;
        case 0x0a:
            e.a = lire(e.bc ?? 0, e);
            e.pc = adr + 1;
            e.modifies = ['a', 'mem'];
            note = `LD A,(BC) : lecture de la case ${h4(e.bc)}h pointée par BC → A = ${h2(e.a)}h.`;
            break;
        case 0x03:
            e.bc = ((e.bc ?? 0) + 1) & 0xffff;
            e.pc = adr + 1;
            e.modifies = ['bc'];
            note = `INC BC : BC = ${h4(e.bc)}h, il pointe sur l’octet suivant.`;
            break;
        case 0x15:
            e.d = ((e.d ?? 0) - 1) & 0xff;
            e.z = e.d === 0;
            e.pc = adr + 1;
            e.modifies = ['d', 'z'];
            note = `DEC D : D = ${h2(e.d)}h, donc Z = ${e.z ? 1 : 0}.`;
            break;
        default:
            e.pc = (adr + 1) & 0xffff;
            note = `Octet ${h2(op)}h non prévu par ce simulateur.`;
    }
    if (e.int && !e.iff) note += ' La demande INT reste en attente : les interruptions sont interdites.';
    else if (e.int && etaitApresEI === false && e.apresEI) note += ' La demande INT attendra la fin de l’instruction suivante.';
    else if (e.int && e.iff && !e.apresEI) note += ' INT est demandée et autorisée : elle sera prise en compte maintenant.';
    e.note = note;
    return e;
}

/* ---------- Styles ---------- */

const CSS = `
.itz{display:grid;gap:.9rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,19.5rem),1fr));font-size:.85rem;color:var(--ink)}
.itz h4{font-family:var(--font-body);font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--ink-3);margin:0 0 .35rem}
.itz-bloc{border:1px solid var(--line);border-radius:.6rem;background:var(--paper-2);padding:.55rem .65rem}
.itz table.itz-listing{display:table;font-family:var(--font-mono);font-size:.76rem;border-collapse:collapse;width:100%;max-width:none;margin:0}
.itz .itz-listing td{padding:.1rem .3rem;white-space:nowrap;border:0;text-align:left;background:transparent;font-weight:400;line-height:1.45}
@media (max-width:30rem){.itz table.itz-listing{font-size:.68rem}.itz .itz-listing td{padding:.1rem .18rem}}
.itz .itz-listing tr.dir td{color:var(--ink-3)}
.itz .itz-listing tr.it td:first-child{box-shadow:inset 3px 0 0 var(--margin)}
.itz .itz-listing td.adr,.itz .itz-listing td.oct{color:var(--ink-3)}
.itz .itz-listing td.etq{color:var(--accent-ink);font-weight:600}
.itz .itz-listing tr.cour td{background:var(--accent-soft)}
.itz .itz-listing tr.cour td.ins{font-weight:700}
.itz .itz-listing tr.prec td{background:color-mix(in oklab,var(--accent) 7%,transparent)}
.itz .itz-listing td.pc{width:1.2rem;color:var(--accent);font-weight:700}
.itz-regs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem}
.itz-reg{border:1px solid var(--line-strong);border-radius:.4rem;background:var(--paper);padding:.2rem .35rem;text-align:center}
.itz-reg span{display:block;font-size:.68rem;color:var(--ink-3)}
.itz-reg b{font-family:var(--font-mono);font-weight:500}
.itz-reg.chg{border-color:var(--accent);background:var(--accent-soft)}
.itz-reg.chg b{font-weight:700}
.itz .flash{animation:itz-flash .7s ease-out}
@keyframes itz-flash{from{box-shadow:0 0 0 4px color-mix(in oklab,var(--accent) 45%,transparent)}to{box-shadow:0 0 0 0 transparent}}
@media (prefers-reduced-motion:reduce){.itz .flash{animation:none}}
.itz-ligne{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;font-family:var(--font-mono);font-size:.78rem}
.itz-case{border:1px solid var(--line-strong);border-radius:.3rem;padding:.1rem .3rem;background:var(--paper);text-align:center;min-width:3.2rem}
.itz-case small{display:block;color:var(--ink-3);font-size:.65rem}
.itz-case.ptr{border-color:var(--accent);background:var(--accent-soft)}
.itz-case.sp{border-color:var(--margin)}
.itz-led{display:inline-block;width:.85rem;height:.85rem;border-radius:50%;border:1px solid var(--line-strong);background:var(--paper)}
.itz-led.on{background:var(--margin);border-color:var(--margin);box-shadow:0 0 6px var(--margin)}
.itz-bit{font:inherit;font-family:var(--font-mono);font-size:.78rem;width:1.7rem;padding:.15rem 0;border:1px solid var(--line-strong);border-radius:.3rem;background:var(--paper);color:var(--ink);cursor:pointer}
.itz-bit[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--paper)}
.itz-puce{font-family:var(--font-mono);font-size:.75rem;padding:.05rem .35rem;border-radius:.3rem;border:1px solid var(--line-strong);background:var(--paper)}
.itz-puce.it{border-color:var(--margin);color:var(--margin)}
.itz-int{display:inline-flex;align-items:center;gap:.35rem;font-size:.8rem}
.itz-int i{width:.7rem;height:.7rem;border-radius:50%;background:var(--line-strong)}
.itz-int.on i{background:var(--margin);box-shadow:0 0 6px var(--margin)}
.itz-banniere{grid-column:1/-1;border-radius:.5rem;padding:.4rem .6rem;font-size:.82rem;border:1px solid var(--margin);color:var(--ink);background:color-mix(in oklab,var(--margin) 12%,transparent)}
.itz-banniere[hidden]{display:none}
.itz-droite{display:grid;gap:.6rem;align-content:start}
`;

function injecterStyle() {
    if (document.getElementById('itz-style')) return;
    const st = document.createElement('style');
    st.id = 'itz-style';
    st.textContent = CSS;
    document.head.appendChild(st);
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', parent?: HTMLElement, texte?: string) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texte !== undefined) e.textContent = texte;
    parent?.appendChild(e);
    return e;
}

/* ---------- Montage ---------- */

export default function (scene: HTMLElement, params: Record<string, unknown>) {
    injecterStyle();
    let port1 = typeof params.port1 === 'number' ? params.port1 & 0xff : 0x5a;
    let historique: Etat[] = [etatInitial()];
    const etat = () => historique[historique.length - 1];

    const racine = el('div', 'itz', scene);
    racine.setAttribute('role', 'group');
    racine.setAttribute('aria-label', 'Simulateur du programme d’interruption Z80');

    const banniere = el('div', 'itz-banniere', racine);
    banniere.hidden = true;

    // Listing
    const blocListing = el('div', 'itz-bloc', racine);
    el('h4', '', blocListing, 'Mémoire programme');
    const defil = el('div', '', blocListing);
    defil.style.overflowX = 'auto';
    const table = el('table', 'itz-listing', defil);
    const tbody = el('tbody', '', table);
    const lignesDom = LIGNES.map((l) => {
        const tr = el('tr', l.directive && !l.octets ? 'dir' : '', tbody);
        if (l.adr !== undefined && dansRoutine(l.adr)) tr.classList.add('it');
        el('td', 'pc', tr);
        el('td', 'adr', tr, l.adr !== undefined ? h4(l.adr) : '');
        el('td', 'oct', tr, l.octets ? (l.octets.length > 3 ? `${h2(l.octets[0])} … ${h2(l.octets[l.octets.length - 1])}` : l.octets.map(h2).join(' ')) : '');
        el('td', 'etq', tr, l.etiquette ? l.etiquette + ':' : '');
        el('td', 'ins', tr, l.texte);
        return tr;
    });

    // Colonne droite
    const droite = el('div', 'itz-droite', racine);

    const blocCpu = el('div', 'itz-bloc', droite);
    el('h4', '', blocCpu, 'Registres du Z80');
    const regs = el('div', 'itz-regs', blocCpu);
    const REGS: [string, string][] = [['pc', 'PC'], ['sp', 'SP'], ['a', 'A'], ['bc', 'BC'], ['d', 'D'], ['z', 'Z'], ['iff', 'IFF (IT)'], ['im', 'Mode IM']];
    const regDom: Record<string, HTMLElement> = {};
    for (const [cle, nom] of REGS) {
        const c = el('div', 'itz-reg', regs);
        el('span', '', c, nom);
        regDom[cle] = el('b', '', c);
    }
    const ligneInt = el('div', 'itz-ligne', blocCpu);
    ligneInt.style.marginTop = '.45rem';
    const temoinInt = el('span', 'itz-int', ligneInt);
    el('i', '', temoinInt);
    const texteInt = el('span', '', temoinInt);
    const compteur = el('span', '', ligneInt);
    compteur.style.cssText = 'margin-left:auto;color:var(--ink-3)';

    const blocMem = el('div', 'itz-bloc', droite);
    el('h4', '', blocMem, 'Données L2 (0103h–0107h) et pile');
    const ligneDonnees = el('div', 'itz-ligne', blocMem);
    const ligneDonneesCases = [0, 1, 2, 3, 4].map((k) => {
        const c = el('div', 'itz-case', ligneDonnees);
        el('small', '', c, h4(L2 + k));
        el('span', '', c, h2(ROM[L2 + k]));
        return c;
    });
    const lignePile = el('div', 'itz-ligne', blocMem);
    lignePile.style.marginTop = '.4rem';
    const pileCases = [0xfffc, 0xfffd, 0xfffe, 0xffff].map((adr) => {
        const c = el('div', 'itz-case', lignePile);
        el('small', '', c, h4(adr));
        const v = el('span', '', c);
        return {adr, c, v};
    });

    const blocPorts = el('div', 'itz-bloc', droite);
    el('h4', '', blocPorts, 'Ports d’entrée-sortie');
    const lignePort1 = el('div', 'itz-ligne', blocPorts);
    el('span', '', lignePort1, 'Port 01h (entrée) :');
    const bits: HTMLButtonElement[] = [];
    for (let b = 7; b >= 0; b--) {
        const bt = el('button', 'itz-bit', lignePort1, String(b)) as HTMLButtonElement;
        bt.type = 'button';
        bt.title = `Bit ${b} du port d’entrée 01h`;
        bt.addEventListener('click', () => {
            port1 ^= 1 << b;
            majPort1();
        });
        bits[b] = bt;
    }
    const valPort1 = el('b', '', lignePort1);
    const lignePort2 = el('div', 'itz-ligne', blocPorts);
    lignePort2.style.marginTop = '.4rem';
    el('span', '', lignePort2, 'Port 02h (sortie) :');
    const leds: HTMLElement[] = [];
    for (let b = 7; b >= 0; b--) leds[b] = el('span', 'itz-led', lignePort2);
    const valPort2 = el('b', '', lignePort2);
    const histo = el('div', 'itz-ligne', blocPorts);
    histo.style.marginTop = '.4rem';
    histo.setAttribute('aria-label', 'Historique des valeurs envoyées sur le port 02h');

    function majPort1() {
        for (let b = 0; b < 8; b++) bits[b].setAttribute('aria-pressed', String(!!(port1 & (1 << b))));
        valPort1.textContent = `= ${h2(port1)}h`;
    }

    // Contrôles et lecture
    const {controles, lecture} = zones(scene);
    const groupe = el('div', '', controles);
    groupe.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:0.4rem';
    bouton(groupe, '⟲ Reset', 'Remettre le Z80 à zéro (reset)', () => {
        arreter();
        historique = [etatInitial()];
        rendre();
    });
    const bAnnuler = bouton(groupe, '◀', 'Revenir à l’étape précédente', () => {
        arreter();
        if (historique.length > 1) historique.pop();
        rendre();
    });
    const bLire = bouton(groupe, '▶ Lire', 'Exécuter en continu', () => (minuteur ? arreter() : lancer()));
    const bPas = bouton(groupe, '▶|', 'Exécuter une instruction', () => {
        arreter();
        avancer();
    });
    bouton(groupe, '⏭ Jusqu’à L4', 'Exécuter jusqu’à la boucle d’attente L4', () => {
        arreter();
        let garde = 200;
        do avancer(false);
        while (garde-- > 0 && !(etat().pc === L4 && etat().iff && !etat().apresEI && !etat().int));
        rendre();
    });
    const bInt = bouton(groupe, '⚡ Demander INT', 'Tirer la ligne INT/ à 0 (demande d’interruption)', () => {
        const e = etat();
        if (e.int) return;
        historique[historique.length - 1] = {...e, int: true};
        lecture.textContent = !e.iff || e.apresEI
            ? 'INT/ tirée à 0 par le périphérique. Les interruptions ne sont pas encore autorisées : la demande attend.'
            : 'INT/ tirée à 0 par le périphérique : elle sera prise en compte à la fin de l’instruction en cours, à la prochaine étape.';
        rendre(false);
    });
    bInt.style.borderColor = 'var(--margin)';
    for (const b of [bAnnuler, bPas]) b.style.minWidth = '2.5rem';

    const vitesse = el('label', '', controles);
    vitesse.style.cssText = 'display:inline-flex;align-items:center;gap:.4rem;min-width:0;flex:0 1 auto';
    el('span', '', vitesse, 'Vitesse');
    const select = el('select', '', vitesse) as HTMLSelectElement;
    select.style.cssText = 'font:inherit;font-size:.82rem;border:1px solid var(--line-strong);border-radius:.4rem;background:var(--paper-2);color:var(--ink);padding:.15rem .3rem';
    for (const [v, t] of [['1400', 'lente'], ['750', 'normale'], ['300', 'rapide']]) {
        const o = el('option', '', select, t) as HTMLOptionElement;
        o.value = v;
    }
    select.value = '750';
    select.addEventListener('change', () => {
        if (minuteur) {
            arreter();
            lancer();
        }
    });

    let minuteur = 0;
    function lancer() {
        minuteur = window.setInterval(() => avancer(), Number(select.value));
        majBoutons();
    }
    function arreter() {
        if (minuteur) window.clearInterval(minuteur);
        minuteur = 0;
        majBoutons();
    }
    function majBoutons() {
        bLire.textContent = minuteur ? '❚❚ Pause' : '▶ Lire';
        bLire.setAttribute('aria-label', minuteur ? 'Mettre en pause' : 'Exécuter en continu');
        bAnnuler.disabled = historique.length <= 1;
        bAnnuler.style.opacity = bAnnuler.disabled ? '0.45' : '1';
        bInt.disabled = etat().int;
        bInt.style.opacity = bInt.disabled ? '0.45' : '1';
    }

    function avancer(afficher = true) {
        historique.push(pas(etat(), port1));
        if (historique.length > 600) historique.splice(1, 1);
        if (afficher) rendre();
    }

    function rendre(majLecture = true) {
        const e = etat();
        // listing
        lignesDom.forEach((tr, k) => {
            const l = LIGNES[k];
            const cour = l.adr === e.pc && !l.directive;
            const prec = l.adr !== undefined && l.adr === e.derniere;
            tr.classList.toggle('cour', cour);
            tr.classList.toggle('prec', prec && !cour);
            (tr.firstChild as HTMLElement).textContent = cour ? '▶' : '';
            if (cour) tr.setAttribute('aria-current', 'step');
            else tr.removeAttribute('aria-current');
        });
        // registres
        const val: Record<string, string> = {
            pc: h4(e.pc) + 'h', sp: h4(e.sp) + 'h', a: h2(e.a) + 'h', bc: h4(e.bc) + 'h', d: h2(e.d) + 'h',
            z: e.z === null ? '?' : e.z ? '1' : '0', iff: e.iff ? (e.apresEI ? '1 (après EI)' : '1') : '0', im: String(e.im),
        };
        for (const [cle] of REGS) {
            regDom[cle].textContent = val[cle];
            const c = regDom[cle].parentElement!;
            const chg = e.modifies.includes(cle);
            c.classList.toggle('chg', chg);
            c.classList.remove('flash');
            if (chg) {
                void c.offsetWidth;
                c.classList.add('flash');
            }
        }
        regDom.iff.style.fontSize = e.apresEI ? '.72rem' : '';
        temoinInt.classList.toggle('on', e.int);
        texteInt.textContent = e.int ? 'INT/ = 0 : demande en attente' : 'INT/ = 1 : pas de demande';
        compteur.textContent = `${e.n} instruction${e.n > 1 ? 's' : ''}`;
        // données et pile
        ligneDonneesCases.forEach((c, k) => c.classList.toggle('ptr', e.bc === L2 + k));
        for (const {adr, c, v} of pileCases) {
            v.textContent = adr in e.pile ? h2(e.pile[adr]) : '··';
            c.classList.toggle('sp', e.sp === adr);
            (c.firstChild as HTMLElement).textContent = h4(adr) + (e.sp === adr ? ' ←SP' : '');
        }
        // ports
        const dern = e.sorties.length ? e.sorties[e.sorties.length - 1].v : null;
        for (let b = 0; b < 8; b++) leds[b].classList.toggle('on', dern !== null && !!(dern & (1 << b)));
        valPort2.textContent = `= ${h2(dern)}h`;
        histo.replaceChildren();
        el('span', '', histo, 'Historique :').style.color = 'var(--ink-3)';
        const vus = e.sorties.slice(-12);
        if (e.sorties.length > 12) el('span', '', histo, '…');
        for (const s of vus) {
            const p = el('span', 'itz-puce' + (s.it ? ' it' : ''), histo, h2(s.v));
            p.title = s.it ? 'envoyé par la routine d’interruption' : 'envoyé par le programme principal';
        }
        if (!e.sorties.length) el('span', '', histo, 'aucune valeur').style.color = 'var(--ink-3)';
        // bannière
        if (e.evenement === 'it') {
            banniere.hidden = false;
            banniere.textContent = '⚡ Interruption : le programme principal est suspendu, la routine IT_MODE1 (0038h) s’exécute.';
        } else if (dansRoutine(e.pc)) {
            banniere.hidden = false;
            banniere.textContent = '⚡ Dans la routine d’interruption IT_MODE1 : les IT sont interdites jusqu’à EI.';
        } else banniere.hidden = true;
        if (majLecture) lecture.textContent = e.note;
        majBoutons();
    }

    majPort1();
    rendre();
}
