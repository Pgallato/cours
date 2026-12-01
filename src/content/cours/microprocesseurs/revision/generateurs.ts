/**
 * Questions générées du cours de microprocesseurs : chaque appel tire de nouvelles valeurs
 * (registres, adresses, octets) et recalcule la réponse et l'explication.
 * Chargé au build (premier tirage, graine fixe) et dans le navigateur (tirages suivants).
 * Codes opératoires : ceux du cours (chapitres 05 à 11) et règles `00 rrr 110` / `01 rrr 110`.
 */
import type {Alea, Generateur, QuestionTiree} from '~/lib/revision';

const h2 = (v: number) => (v & 0xff).toString(16).toUpperCase().padStart(2, '0');
const h4 = (v: number) => (v & 0xffff).toString(16).toUpperCase().padStart(4, '0');
const b8 = (v: number) => (v & 0xff).toString(2).padStart(8, '0').replace(/(\d{4})(\d{4})/, '$1 $2');

/** Réponses acceptées pour une valeur hexadécimale (avec ou sans h, 0x, zéros de tête). */
function variantesHex(v: number, chiffres: number): string[] {
    const s = v.toString(16).toUpperCase().padStart(chiffres, '0');
    const court = v.toString(16).toUpperCase();
    return [...new Set([s, s + 'h', '0x' + s, court, court + 'h', '0x' + court])];
}

/** QCM à une bonne réponse : la bonne et trois leurres distincts (pris dans l'ordre, doublons écartés). */
function qcm(alea: Alea, q: string, bonne: string, leurres: string[], explication: string): QuestionTiree {
    const choix = [bonne];
    for (const l of leurres) if (!choix.includes(l) && choix.length < 4) choix.push(l);
    // leurres en double : on complète en modifiant le dernier octet hexadécimal de la bonne réponse
    const m = [...bonne.matchAll(/[0-9A-F]{2}/g)].pop();
    for (let essai = 0; m && choix.length < 4 && essai < 20; essai++) {
        const v = (parseInt(m[0], 16) + alea.parmi([1, -1, 0x10, -0x10, 2, 0x80])) & 0xff;
        const l = bonne.slice(0, m.index) + h2(v) + bonne.slice(m.index! + 2);
        if (!choix.includes(l)) choix.push(l);
    }
    const ordre = alea.plusieurs(choix.map((_, i) => i), choix.length);
    return {q, choix: ordre.map((i) => choix[i]), bonne: ordre.indexOf(0), explication};
}

const REG = [
    ['B', 0b000],
    ['C', 0b001],
    ['D', 0b010],
    ['E', 0b011],
    ['H', 0b100],
    ['L', 0b101],
    ['A', 0b111],
] as const;
const bits3 = (n: number) => n.toString(2).padStart(3, '0');

export const generateurs: Record<string, Generateur> = {
    /* ---------------- Adressage ---------------- */
    'adresse-hl': (a) => {
        const r = a.parmi(['A', 'B', 'C', 'D', 'E']);
        const H = a.entier(0, 255);
        const L = a.entier(0, 255);
        const adr = (H << 8) | L;
        return {
            q: `Si H = ${h2(H)}h et L = ${h2(L)}h, à quelle adresse (en hexadécimal) \`LD ${r},(HL)\` va-t-elle lire ?`,
            saisie: variantesHex(adr, 4),
            explication: `H est l’octet de poids fort et L celui de poids faible : (HL) désigne la case **${h4(adr)}h**.`,
        };
    },
    'adresse-ix': (a) => {
        const ix = a.entier(0x1000, 0xefff);
        const d = a.entier(1, 0x30);
        const adr = ix + d;
        return qcm(
            a,
            `Avant \`LD A,(IX+${h2(d)}h)\` : IX = ${h4(ix)}h. Quelle case mémoire est lue ?`,
            h4(adr) + 'h',
            [h4(ix) + 'h', h4(ix - d) + 'h', h4(ix + d * 0x100) + 'h', h4(adr + 1) + 'h'],
            `Adressage indexé : adresse = IX + d = ${h4(ix)}h + ${h2(d)}h = **${h4(adr)}h**. IX n’est pas modifié.`,
        );
    },
    'mode-adressage': (a) => {
        const n = a.entier(0, 255);
        const nn = a.entier(0x1000, 0xffff);
        const cas = a.parmi([
            [`LD ${a.parmi(['A', 'B', 'C', 'D', 'E'])},${h2(n)}h`, 'Immédiat', 'la valeur est écrite dans l’instruction'],
            [`LD A,(${h4(nn)}h)`, 'Direct', 'l’adresse de la donnée est écrite dans l’instruction'],
            [`LD ${a.parmi(['A', 'B', 'C', 'D', 'E'])},(HL)`, 'Indirect par registre', 'l’adresse est dans la paire HL (pointeur)'],
            [`LD A,(IX+${h2(a.entier(1, 0x7f))}h)`, 'Indexé', 'adresse = registre IX + constante'],
        ] as const);
        const modes = ['Immédiat', 'Direct', 'Indirect par registre', 'Indexé'];
        return {
            q: `Quel mode d’adressage utilise \`${cas[0]}\` ?`,
            choix: modes,
            bonne: modes.indexOf(cas[1]),
            explication: `${cas[1]} : ${cas[2]}.`,
        };
    },
    'code-ld-r-n': (a) => {
        const [r, code] = a.parmi(REG);
        const n = a.entier(0, 255);
        const op = (code << 3) | 0b110;
        const mauvais = (code << 3) | 0b01000110; // 01 rrr 110 (LD r,(HL))
        return qcm(
            a,
            `\`LD r,n\` s’écrit \`00 rrr 110\` suivi de n (A = 111, B = 000, C = 001, D = 010, E = 011, H = 100, L = 101). Quel est le code hexadécimal de \`LD ${r},${h2(n)}h\` ?`,
            `${h2(op)} ${h2(n)}`,
            [`${h2(n)} ${h2(op)}`, `${h2(mauvais)} ${h2(n)}`, `${h2((code << 4) | 0b0110)} ${h2(n)}`, `${h2(op + 1)} ${h2(n)}`],
            `00 ${bits3(code)} 110 = ${b8(op)} = ${h2(op)}h, suivi de la valeur ${h2(n)}h.`,
        );
    },
    'code-ld-r-hl': (a) => {
        const [r, code] = a.parmi(REG.filter(([x]) => x !== 'H' && x !== 'L'));
        const op = 0b01000110 | (code << 3);
        return {
            q: `\`LD r,(HL)\` s’écrit \`01 rrr 110\` (A = 111, B = 000, C = 001, D = 010, E = 011). Quel est le code opératoire de \`LD ${r},(HL)\` ?`,
            saisie: variantesHex(op, 2),
            explication: `01 ${bits3(code)} 110 = ${b8(op)} = **${h2(op)}h**.`,
        };
    },
    'code-movlw': (a) => {
        const k = a.entier(0, 255);
        const code = 0xc00 | k;
        return {
            q: `Sur le PIC10F, \`MOVLW k\` s’écrit \`1100 kkkk kkkk\` (12 bits). Quel est le code hexadécimal de \`MOVLW 0x${h2(k)}\` ?`,
            saisie: variantesHex(code, 3),
            explication: `1100 ${b8(k)} = **${code.toString(16).toUpperCase()}h**.`,
        };
    },
    'code-movf': (a) => {
        const f = a.entier(0, 31);
        const d = a.entier(0, 1);
        const code = 0x200 | (d << 5) | f;
        const bits = code.toString(2).padStart(12, '0').replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
        return {
            q: `Sur le PIC10F, \`MOVF f,d\` s’écrit \`0010 00df ffff\`. Quel est le code hexadécimal de \`MOVF 0x${h2(f)},${d}\` ?`,
            saisie: variantesHex(code, 3),
            explication: `d = ${d}, f = ${f.toString(2).padStart(5, '0')} : ${bits} = **${code.toString(16).toUpperCase().padStart(3, '0')}h**${d ? ' (destination : le registre f)' : ' (destination : W)'}.`,
        };
    },

    /* ---------------- Codage, endianness, désassemblage ---------------- */
    'octets-instruction': (a) => {
        const nn = a.entier(0x0100, 0xfeff);
        const [mn, op] = a.parmi([
            ['JP', 0xc3],
            ['CALL', 0xcd],
            ['LD A,', 0x3a],
            ['LD HL,', 0x21],
        ] as const);
        const texte = mn === 'LD A,' ? `LD A,(${h4(nn)}h)` : `${mn}${mn.endsWith(',') ? '' : ' '}${h4(nn)}h`;
        const H = nn >> 8;
        const L = nn & 0xff;
        return qcm(
            a,
            `Comment l’instruction \`${texte}\` est-elle rangée en mémoire sur le Z80 ?`,
            `${h2(op)} ${h2(L)} ${h2(H)}`,
            [`${h2(op)} ${h2(H)} ${h2(L)}`, `${h2(L)} ${h2(H)} ${h2(op)}`, `${h2(H)} ${h2(L)} ${h2(op)}`],
            `Code opératoire ${h2(op)}h, puis l’adresse ${h4(nn)}h **octet de poids faible en premier** (little-endian) : ${h2(L)} puis ${h2(H)}.`,
        );
    },
    desassembler: (a) => {
        const n = a.entier(0, 255);
        const nn = a.entier(0x0010, 0xfff0);
        const L = h2(nn & 0xff);
        const H = h2(nn >> 8);
        const cas = a.parmi([
            {o: `3E ${h2(n)}`, b: `LD A,${h2(n)}h`, f: [`LD B,${h2(n)}h`, `LD A,(${h2(n)}h)`, `ADD A,${h2(n)}h`], e: '3E = `LD A,n`'},
            {o: `06 ${h2(n)}`, b: `LD B,${h2(n)}h`, f: [`LD A,${h2(n)}h`, `LD C,${h2(n)}h`, `INC B`], e: '06 = `LD B,n`'},
            {o: `C3 ${L} ${H}`, b: `JP ${h4(nn)}h`, f: [`JP ${L}${H}h`, `CALL ${h4(nn)}h`, `JP NZ,${h4(nn)}h`], e: 'C3 = `JP nn`, adresse poids faible en premier'},
            {o: `CD ${L} ${H}`, b: `CALL ${h4(nn)}h`, f: [`CALL ${L}${H}h`, `JP ${h4(nn)}h`, `LD A,(${h4(nn)}h)`], e: 'CD = `CALL nn`, adresse poids faible en premier'},
            {o: `C2 ${L} ${H}`, b: `JP NZ,${h4(nn)}h`, f: [`JP ${h4(nn)}h`, `JP NZ,${L}${H}h`, `CALL ${h4(nn)}h`], e: 'C2 = `JP NZ,nn`'},
            {o: `21 ${L} ${H}`, b: `LD HL,${h4(nn)}h`, f: [`LD HL,${L}${H}h`, `LD A,(${h4(nn)}h)`, `INC HL`], e: '21 = `LD HL,nn`, valeur poids faible en premier'},
            {o: `3A ${L} ${H}`, b: `LD A,(${h4(nn)}h)`, f: [`LD A,(${L}${H}h)`, `LD A,${h4(nn)}h`, `LD HL,${h4(nn)}h`], e: '3A = `LD A,(nn)` (adressage direct)'},
        ]);
        return qcm(a, `Désassembler \`${cas.o}\` :`, `\`${cas.b}\``, cas.f.map((x) => `\`${x}\``), `${cas.e} : \`${cas.o}\` = \`${cas.b}\`.`);
    },
    endianness: (a) => {
        const o = a.plusieurs(Array.from({length: 240}, (_, i) => i + 16), 4);
        const v = o.map(h2);
        const big = a.entier(0, 1) === 1;
        const juste = big ? v.join(' ') : [...v].reverse().join(' ');
        const autre = big ? [...v].reverse().join(' ') : v.join(' ');
        return qcm(
            a,
            `En **${big ? 'big' : 'little'}-endian**, comment est rangée la valeur ${v.join('')}h à partir de l’adresse +0 ?`,
            juste,
            [autre, [v[1], v[0], v[3], v[2]].join(' '), [v[2], v[3], v[0], v[1]].join(' ')],
            big
                ? 'Big-endian : octet de poids **fort** en premier.'
                : 'Little-endian (comme le Z80) : octet de poids **faible** en premier.',
        );
    },
    'pc-apres': (a) => {
        const adr = a.entier(0x0100, 0x7fff);
        const cas = a.parmi([
            {t: `LD A,B`, s: 1},
            {t: `INC A`, s: 1},
            {t: `ADD A,B`, s: 1},
            {t: `LD A,${h2(a.entier(0, 255))}h`, s: 2},
            {t: `LD B,${h2(a.entier(0, 255))}h`, s: 2},
            {t: `LD HL,${h4(a.entier(0, 0xffff))}h`, s: 3},
            {t: `LD A,(${h4(a.entier(0, 0xffff))}h)`, s: 3},
        ]);
        const pc = adr + cas.s;
        return {
            q: `\`${cas.t}\` est rangée à l’adresse ${h4(adr)}h. Que vaut le PC après cette instruction (en hexadécimal) ?`,
            saisie: variantesHex(pc, 4),
            explication: `L’instruction occupe ${cas.s} octet${cas.s > 1 ? 's' : ''} et ne saute pas : PC ← ${h4(adr)}h + ${cas.s} = **${h4(pc)}h**.`,
        };
    },
    'pc-saut': (a) => {
        const adr = a.entier(0x0100, 0x7fff);
        const cible = a.entier(0x0100, 0xffff);
        return qcm(
            a,
            `\`JP ${h4(cible)}h\` est rangée à l’adresse ${h4(adr)}h. Que vaut le PC après son exécution ?`,
            h4(cible) + 'h',
            [h4(adr + 3) + 'h', h4(adr + 1) + 'h', h4(((cible & 0xff) << 8) | (cible >> 8)) + 'h'],
            `Un saut charge l’adresse cible dans le PC : **${h4(cible)}h**, au lieu de ${h4(adr + 3)}h (PC + 3).`,
        );
    },

    /* ---------------- Décodage d'adresses, mémoires ---------------- */
    'decodage-plage': (a) => {
        const s = a.entier(0, 15);
        const deb = s << 12;
        const fin = deb | 0x0fff;
        const autre = (x: number) => `${h4(x << 12)}h à ${h4((x << 12) | 0x0fff)}h`;
        return qcm(
            a,
            `Bus d’adresses de 16 bits : A15…A12 entrent dans un décodeur, A11…A0 vont à tous les boîtiers. Quelle plage d’adresses sélectionne la sortie ${s} du décodeur ?`,
            autre(s),
            [autre((s + 1) % 16), `${h4(s)}h à ${h4(s + 0x0fff)}h`, `${h4(deb)}h à ${h4(deb | 0xff)}h`, autre((s + 15) % 16)],
            `Sortie ${s} : A15…A12 = ${s.toString(2).padStart(4, '0')}, donc de ${h4(deb)}h à ${h4(fin)}h (A11…A0 parcourent 000h à FFFh).`,
        );
    },
    'capacite-memoire': (a) => {
        const mots = a.parmi([8, 16, 32, 64, 128, 256, 512]);
        const largeur = a.parmi([1, 4, 8, 16]);
        const kbits = mots * largeur;
        const f = (k: number) => (k >= 1024 ? `${k / 1024} Mbit` : `${k} kbit`);
        return qcm(
            a,
            `Une mémoire est organisée en ${mots} K × ${largeur}. Quelle est sa capacité ?`,
            f(kbits),
            [f(mots), f(kbits * 8), f(Math.max(1, kbits / 8)), `${kbits} Mbit`],
            `${mots} K mots de ${largeur} bit${largeur > 1 ? 's' : ''} = ${kbits} K bits = **${f(kbits)}** (1 Mbit = 1024 kbit).`,
        );
    },

    /* ---------------- Pile et appels ---------------- */
    'pile-call': (a) => {
        const adr = a.entier(0x0100, 0x7ff0);
        const cible = a.entier(0x1000, 0xefff);
        const sp0 = a.parmi([0xffff, 0xfff0, 0x8000, 0x9000]);
        const ret = adr + 3;
        const sp = sp0 - 2;
        const variante = a.entier(0, 2);
        const intro = `\`CALL ${h4(cible)}h\` est rangée en ${h4(adr)}h–${h4(adr + 2)}h et SP vaut ${h4(sp0)}h avant l’appel.`;
        if (variante === 0) {
            return {
                q: `${intro} Quelle adresse de retour est empilée (en hexadécimal) ?`,
                saisie: variantesHex(ret, 4),
                explication: `Après la lecture des trois octets du CALL, le PC vaut ${h4(adr)}h + 3 = **${h4(ret)}h** : c’est l’adresse de retour.`,
            };
        }
        if (variante === 1) {
            return {
                q: `${intro} Que vaut SP après le CALL (en hexadécimal) ?`,
                saisie: variantesHex(sp, 4),
                explication: `L’adresse de retour occupe 2 octets : SP ← ${h4(sp0)}h − 2 = **${h4(sp)}h**.`,
            };
        }
        return qcm(
            a,
            `${intro} Que contient la case ${h4(sp)}h (sommet de la pile) après le CALL ?`,
            h2(ret & 0xff) + 'h',
            [h2(ret >> 8) + 'h', h2(cible & 0xff) + 'h', h2(cible >> 8) + 'h'],
            `Adresse de retour ${h4(ret)}h : PC(H) = ${h2(ret >> 8)}h est empilé d’abord (en ${h4(sp0 - 1)}h), puis PC(L) = **${h2(ret & 0xff)}h** en ${h4(sp)}h, où pointe SP.`,
        );
    },
    'pile-push': (a) => {
        const sp0 = a.parmi([0xffff, 0xfff0, 0x8000, 0xa000, 0xd000]);
        const push = a.entier(1, 4);
        const pop = a.entier(0, push);
        const paires = a.plusieurs(['BC', 'DE', 'HL', 'AF'], push);
        const sp = sp0 - 2 * push + 2 * pop;
        const seq = [...paires.map((p) => `PUSH ${p}`), ...[...paires].reverse().slice(0, pop).map((p) => `POP ${p}`)].join(' · ');
        return {
            q: `SP vaut ${h4(sp0)}h. Que vaut SP après \`${seq}\` (en hexadécimal) ?`,
            saisie: variantesHex(sp, 4),
            explication: `Chaque PUSH retire 2 à SP, chaque POP ajoute 2 : ${h4(sp0)}h − ${2 * push} + ${2 * pop} = **${h4(sp)}h**.`,
        };
    },
    'pile-ordre': (a) => {
        const p = a.plusieurs(['BC', 'DE', 'HL', 'AF'], 3);
        const juste = [...p].reverse().map((x) => `POP ${x}`).join(' · ');
        return qcm(
            a,
            `Une routine commence par \`${p.map((x) => `PUSH ${x}`).join(' · ')}\`. Dans quel ordre faut-il restituer les registres ?`,
            `\`${juste}\``,
            [
                `\`${p.map((x) => `POP ${x}`).join(' · ')}\``,
                `\`${[p[1], p[0], p[2]].map((x) => `POP ${x}`).join(' · ')}\``,
                `\`${[p[2], p[0], p[1]].map((x) => `POP ${x}`).join(' · ')}\``,
            ],
            `La pile est LIFO : on restitue dans l’ordre **inverse** de la sauvegarde, ${p[2]} en premier.`,
        );
    },

    /* ---------------- ALU ---------------- */
    'alu-logique': (a) => {
        const A = a.entier(0, 255);
        const B = a.entier(0, 255);
        const op = a.parmi(['AND', 'OR', 'XOR'] as const);
        const r = op === 'AND' ? A & B : op === 'OR' ? A | B : A ^ B;
        const autres = [A & B, A | B, A ^ B, (A + B) & 0xff, ~A & 0xff].filter((x) => x !== r);
        return qcm(
            a,
            `A = ${h2(A)}h et B = ${h2(B)}h. Que vaut A après \`${op} B\` ?`,
            h2(r) + 'h',
            autres.map((x) => h2(x) + 'h'),
            `${b8(A)} ${op === 'AND' ? 'ET' : op === 'OR' ? 'OU' : 'OU exclusif'} ${b8(B)} = ${b8(r)} = **${h2(r)}h**.`,
        );
    },
    'alu-add': (a) => {
        const A = a.entier(0, 255);
        const B = a.entier(0, 255);
        const s = A + B;
        const r = s & 0xff;
        const c = s > 255 ? 1 : 0;
        return qcm(
            a,
            `A = ${h2(A)}h et B = ${h2(B)}h. Après \`ADD A,B\`, que valent A et l’indicateur de retenue C ?`,
            `A = ${h2(r)}h, C = ${c}`,
            [`A = ${h2(r)}h, C = ${1 - c}`, `A = ${h2(A ^ B)}h, C = ${c}`, `A = ${h2((r + 1) & 0xff)}h, C = ${c}`, `A = ${h2(B)}h, C = 0`],
            `${h2(A)}h + ${h2(B)}h = ${s.toString(16).toUpperCase()}h${c ? ' : le résultat dépasse FFh, A garde les 8 bits de poids faible et C = 1' : ' : pas de dépassement, C = 0'}. A = **${h2(r)}h**.`,
        );
    },
    'alu-rotation': (a) => {
        const A = a.entier(0, 255);
        const c = a.entier(0, 1);
        const gauche = a.entier(0, 1) === 1;
        const r = gauche ? ((A << 1) | c) & 0xff : (A >> 1) | (c << 7);
        const cOut = gauche ? A >> 7 : A & 1;
        const leurres = gauche
            ? [(A >> 1) | (c << 7), ((A << 1) | (1 - c)) & 0xff, (A << 1) & 0xff | (A >> 7)]
            : [((A << 1) | c) & 0xff, (A >> 1) | ((1 - c) << 7), (A >> 1) | ((A & 1) << 7)];
        return qcm(
            a,
            `A = ${h2(A)}h et la retenue C = ${c}. Que vaut A après \`${gauche ? 'RLA' : 'RRA'}\` (rotation à ${gauche ? 'gauche' : 'droite'} à travers la retenue) ?`,
            h2(r) + 'h',
            leurres.map((x) => h2(x) + 'h'),
            `${b8(A)} décalé à ${gauche ? 'gauche' : 'droite'}, l’ancienne retenue (${c}) entre ${gauche ? 'à droite' : 'à gauche'} : ${b8(r)} = **${h2(r)}h**, et le bit sorti (${cOut}) va dans C.`,
        );
    },
    'alu-inc-dec': (a) => {
        const v = a.parmi([0x00, 0x01, 0xff, 0x10, 0x80, a.entier(2, 254)]);
        const inc = a.entier(0, 1) === 1;
        const r = inc ? (v + 1) & 0xff : (v - 1) & 0xff;
        const reg = a.parmi(['A', 'B', 'D']);
        return {
            q: `${reg} = ${h2(v)}h. Que vaut ${reg} après \`${inc ? 'INC' : 'DEC'} ${reg}\` (en hexadécimal) ? Et l’indicateur Z ?`,
            choix: [`${h2(r)}h, Z = ${r === 0 ? 1 : 0}`, `${h2(r)}h, Z = ${r === 0 ? 0 : 1}`, `${h2(inc ? v - 1 : v + 1)}h, Z = 0`, `${h2(v)}h, Z = ${v === 0 ? 1 : 0}`],
            bonne: 0,
            explication: `${h2(v)}h ${inc ? '+' : '−'} 1 = **${h2(r)}h** (calcul sur 8 bits, ${inc ? 'FFh + 1 = 00h' : '00h − 1 = FFh'}) ; Z = 1 seulement si le résultat est nul.`,
        };
    },
    'cp-saut': (a) => {
        const A = a.entier(0, 9);
        const B = a.parmi([A, A, a.entier(0, 9)]);
        const cond = a.parmi(['NZ', 'Z'] as const);
        const z = A === B;
        const saute = cond === 'Z' ? z : !z;
        return {
            q: `A = ${A} et B = ${B}. Après \`CP B\`, l’instruction \`JP ${cond},boucle\` saute-t-elle ?`,
            choix: ['Oui', 'Non'],
            bonne: saute ? 0 : 1,
            explication: `\`CP B\` calcule A − B = ${A - B} sans modifier A : Z = ${z ? 1 : 0}. \`JP ${cond}\` saute si ${cond === 'Z' ? 'Z = 1' : 'Z = 0'} : ${saute ? 'oui' : 'non'}.`,
        };
    },

    /* ---------------- Boucles et programmes ---------------- */
    'boucle-tours': (a) => {
        const k = a.entier(2, 20);
        const dec = a.entier(0, 1) === 1;
        const prog = dec
            ? `LD B,${k} · boucle: … · DEC B · JP NZ,boucle`
            : `LD B,0 · boucle: … · INC B · LD A,${k} · CP B · JP NZ,boucle`;
        return {
            q: `Combien de tours fait la boucle \`${prog}\` ?`,
            saisie: [String(k)],
            explication: dec
                ? `B part de ${k} et diminue de 1 à chaque tour ; la boucle s’arrête quand B atteint 0 : **${k} tours**.`
                : `B part de 0 et augmente de 1 à chaque tour ; la boucle s’arrête quand B = A = ${k} : **${k} tours**. (Sans suffixe h, ${k} est décimal.)`,
        };
    },
    'boucle-derniere-case': (a) => {
        const hl = a.entier(0x2000, 0x8000);
        const tours = a.entier(3, 20);
        const inc = a.entier(0, 1) === 1;
        const der = inc ? hl + tours - 1 : hl - tours + 1;
        return qcm(
            a,
            `HL = ${h4(hl)}h. Une boucle exécute ${tours} fois \`LD (HL),C\` puis \`${inc ? 'INC' : 'DEC'} HL\`. Quelle est la dernière case écrite ?`,
            h4(der) + 'h',
            [h4(inc ? der + 1 : der - 1) + 'h', h4(inc ? hl + tours : hl - tours) + 'h', h4(inc ? hl + (tours - 1) * 0x10 : hl - (tours - 1) * 0x10) + 'h', h4(inc ? hl - tours + 1 : hl + tours - 1) + 'h'],
            `Tour 1 : ${h4(hl)}h ; tour ${tours} : ${h4(hl)}h ${inc ? '+' : '−'} ${tours - 1} (= ${h2(tours - 1)}h) = **${h4(der)}h**.`,
        );
    },
    'boucle-tableau': (a) => {
        const base = a.entier(0x80, 0xf0);
        const octets = a.plusieurs(Array.from({length: 240}, (_, i) => i + 16), 4);
        const n = a.entier(2, 4);
        const inc = a.entier(0, 1) === 1;
        const depart = inc ? base : base + n - 1;
        // C reçoit successivement octets[depart - base], …
        const lus = Array.from({length: n}, (_, i) => octets[inc ? i : n - 1 - i]);
        const memoire = octets.map((o, i) => `${h2(base + i)}h : ${h2(o)}`).join(', ');
        return qcm(
            a,
            `Mémoire : ${memoire}. Programme : \`LD HL,${h4(depart)}h\` · \`LD B,0\` · \`LD A,${n}\` · \`ici: LD C,(HL)\` · \`${inc ? 'INC' : 'DEC'} HL\` · \`DEC A\` · \`CP B\` · \`JP NZ,ici\` · \`LD A,C\`. Que vaut A à la fin ?`,
            h2(lus[n - 1]) + 'h',
            [h2(lus[0]) + 'h', h2(lus[Math.max(0, n - 2)]) + 'h', h2(octets[inc ? Math.min(n, 3) : 3]) + 'h', '00h'],
            `La boucle fait ${n} tours (A = ${n} jusqu’à 0) ; C reçoit successivement ${lus.map((x) => h2(x) + 'h').join(', ')} en ${inc ? 'montant' : 'descendant'} depuis ${h4(depart)}h. \`LD A,C\` donne A = **${h2(lus[n - 1])}h**.`,
        );
    },

    /* ---------------- Interruptions ---------------- */
    'vecteur-it': (a) => {
        const cas = a.parmi([
            ['Z80', 'RESET', '0000h'],
            ['Z80', 'INT en mode 1', '0038h'],
            ['Z80', 'NMI', '0066h'],
            ['PIC 16F', 'l’interruption', '0004h'],
            ['PIC 18F', 'l’interruption haute priorité', '0008h'],
            ['PIC 18F', 'l’interruption basse priorité', '0018h'],
        ] as const);
        return qcm(
            a,
            `Sur un ${cas[0]}, quelle est l’adresse du vecteur de ${cas[1]} ?`,
            cas[2],
            a.plusieurs(['0000h', '0038h', '0066h', '0004h', '0008h', '0018h'].filter((x) => x !== cas[2]), 3),
            'Z80 : RESET 0000h, INT (mode 1) 0038h, NMI 0066h. PIC16F : IT 0004h. PIC18F : haute priorité 0008h, basse priorité 0018h.',
        );
    },
    'it-retour': (a) => {
        const adr = a.entier(0x0100, 0x7fff);
        const [t, s] = a.parmi([
            ['JP L4', 3],
            ['INC BC', 1],
            ['LD A,(BC)', 1],
            ['OUT (02H),A', 2],
            ['LD D,05H', 2],
        ] as const);
        const ret = t === 'JP L4' ? adr : adr + s;
        return {
            q: `Une INT (mode 1, IT autorisées) arrive pendant \`${t === 'JP L4' ? `L4: JP L4` : t}\`, rangée en ${h4(adr)}h. Quelle adresse est empilée avant le saut en 0038h (en hexadécimal) ?`,
            saisie: variantesHex(ret, 4),
            explication:
                t === 'JP L4'
                    ? `Le Z80 termine l’instruction en cours : \`JP L4\` remet le PC à ${h4(adr)}h, c’est donc **${h4(ret)}h** qui est empilée ; RETI y reviendra.`
                    : `Le Z80 termine l’instruction en cours (${s} octet${s > 1 ? 's' : ''}) : le PC vaut alors ${h4(adr)}h + ${s} = **${h4(ret)}h**, adresse empilée pour le retour.`,
        };
    },
};
