/**
 * Révision du cours « Maîtriser les intégrales » (hors programme).
 * Une série par chapitre (affichée à la fin du chapitre, « Vérifier ») et un examen blanc tiré dans toute la banque
 * (chapitre 11). Les questions `tirage(...)` sont générées : nouvelles valeurs à chaque affichage.
 * Format : voir src/lib/revision.ts (balisage court : `code`, **gras**, formules `$…$` en KaTeX — antislashs doublés).
 */
import {tirage, type Carte, type ElementChecklist, type Question} from '~/lib/revision';
import {generateurs} from './generateurs';

export const themes = {
    riemann: 'Aire et sommes de Riemann',
    fondamental: 'Primitives et théorème fondamental',
    proprietes: 'Propriétés de l’intégrale',
    usuelles: 'Primitives usuelles',
    ipp: 'Intégration par parties',
    changement: 'Changement de variable',
    rationnelles: 'Fractions rationnelles et trigonométrie',
    impropres: 'Intégrales impropres',
    applications: 'Applications',
} as const;

export type Theme = keyof typeof themes;

const gen = (nom: string, theme: Theme, k = 0) => ({...tirage('integrales', nom, generateurs, theme, k), theme});

export const questions: (Question & {theme: Theme})[] = [
    // ------------------------------------------------------------------ 1. Aire et Riemann
    {
        theme: 'riemann',
        q: 'Que représente $\\int_a^b f(x)\\,dx$ quand $f$ est positive sur $[a\\,;\\,b]$ ($a < b$) ?',
        choix: ['L’aire entre la courbe, l’axe des abscisses et les droites $x = a$, $x = b$', 'La pente moyenne de $f$', 'La longueur de la courbe', 'La valeur maximale de $f$'],
        bonne: 0,
        explication: 'Pour $f \\ge 0$, l’intégrale est l’aire sous la courbe (en unités d’aire). Si $f$ change de signe, c’est une aire **algébrique**.',
    },
    {
        theme: 'riemann',
        q: 'Que vaut $\\int_0^{2\\pi} \\sin x\\,dx$ ?',
        choix: ['$0$', '$4$', '$2$', '$2\\pi$'],
        bonne: 0,
        explication: 'L’aire au-dessus de l’axe (sur $[0\\,;\\,\\pi]$, vaut 2) compense exactement celle en dessous (sur $[\\pi\\,;\\,2\\pi]$, vaut $-2$). L’aire **géométrique** totale, elle, vaut 4.',
    },
    {
        theme: 'riemann',
        q: 'Dans une somme de Riemann $\\frac{b-a}{n}\\sum_{k=0}^{n-1} f(x_k)$, que représente $\\frac{b-a}{n}$ ?',
        choix: ['La largeur de chaque rectangle', 'La hauteur de chaque rectangle', 'Le nombre de rectangles', 'L’erreur commise'],
        bonne: 0,
        explication: 'On coupe $[a\\,;\\,b]$ en $n$ morceaux de même largeur $h = \\frac{b-a}{n}$ ; la hauteur de chaque rectangle est $f(x_k)$.',
    },
    {
        theme: 'riemann',
        q: 'Pour une fonction **croissante** sur $[a\\,;\\,b]$, la méthode des rectangles à gauche…',
        choix: ['sous-estime l’intégrale', 'surestime l’intégrale', 'donne la valeur exacte', 'dépend de $n$ : on ne peut rien dire'],
        bonne: 0,
        explication: 'À gauche, on prend la hauteur au début de chaque intervalle : c’est la plus petite valeur sur ce morceau si $f$ croît. Les rectangles sont donc sous la courbe.',
    },
    {
        theme: 'riemann',
        q: 'Que vaut $\\lim_{n\\to+\\infty} \\frac{1}{n}\\sum_{k=1}^{n} \\frac{k}{n}$ ?',
        saisie: ['1/2', '0,5', '0.5'],
        explication: 'C’est une somme de Riemann de $f(x) = x$ sur $[0\\,;\\,1]$ : la limite vaut $\\int_0^1 x\\,dx = \\frac{1}{2}$.',
    },
    {
        theme: 'riemann',
        q: 'Que vaut $\\int_{-3}^{3} 2\\,dx$ ?',
        saisie: ['12'],
        explication: 'Aire d’un rectangle de largeur $3 - (-3) = 6$ et de hauteur 2 : $12$.',
    },
    gen('somme-gauche', 'riemann'),

    // ------------------------------------------------------------------ 2. Théorème fondamental
    {
        theme: 'fondamental',
        q: '$F$ est une primitive de $f$ sur un intervalle $I$ signifie que…',
        choix: ['$F\' = f$ sur $I$', '$f\' = F$ sur $I$', '$F = \\int f$ en un point', '$F(0) = 0$'],
        bonne: 0,
        explication: 'Une primitive, c’est une « anti-dérivée » : on cherche $F$ dont la dérivée est $f$.',
    },
    {
        theme: 'fondamental',
        q: 'Si $F$ et $G$ sont deux primitives de $f$ sur un **intervalle**, alors…',
        choix: ['$F - G$ est constante', '$F = G$', '$F - G = x$', '$F \\cdot G$ est constante'],
        bonne: 0,
        explication: '$(F - G)\' = f - f = 0$ sur un intervalle, donc $F - G$ est constante. D’où le « $+\\,C$ ».',
    },
    {
        theme: 'fondamental',
        q: 'Soit $F(x) = \\int_1^x \\ln t\\,dt$. Que vaut $F\'(x)$ pour $x > 0$ ?',
        choix: ['$\\ln x$', '$\\frac{1}{x}$', '$x\\ln x - x$', '$\\ln x - \\ln 1$'],
        bonne: 0,
        explication: 'Théorème fondamental : $x \\mapsto \\int_a^x f(t)\\,dt$ est **la** primitive de $f$ qui s’annule en $a$ ; sa dérivée est $f(x)$.',
    },
    {
        theme: 'fondamental',
        q: 'Que vaut $\\int_0^1 3x^2\\,dx$ ?',
        saisie: ['1'],
        explication: '$[x^3]_0^1 = 1 - 0 = 1$.',
    },
    {
        theme: 'fondamental',
        q: 'Soit $F(x) = \\int_0^x f(t)\\,dt$ où $f$ est continue et **négative**. Alors $F$ est…',
        choix: ['décroissante', 'croissante', 'constante', 'négative et croissante'],
        bonne: 0,
        explication: '$F\' = f \\le 0$ : $F$ décroît. Sur l’animation, on voit la courbe de $F$ descendre dès que $f$ passe sous l’axe.',
    },
    {
        theme: 'fondamental',
        q: 'Quelle est la primitive de $x \\mapsto 2x$ qui vaut $5$ en $x = 1$ ?',
        choix: ['$x^2 + 4$', '$x^2 + 5$', '$x^2$', '$2x + 3$'],
        bonne: 0,
        explication: 'Les primitives sont $x^2 + C$ ; $1 + C = 5$ donne $C = 4$.',
    },
    gen('primitive-monome', 'fondamental'),
    gen('derivee-borne-variable', 'fondamental'),
    gen('integrale-polynome', 'fondamental'),

    // ------------------------------------------------------------------ 3. Propriétés
    {
        theme: 'proprietes',
        q: 'Sachant $\\int_0^2 f = 3$ et $\\int_2^5 f = -1$, que vaut $\\int_0^5 f$ ?',
        saisie: ['2'],
        explication: 'Relation de Chasles : $\\int_0^5 f = \\int_0^2 f + \\int_2^5 f = 3 - 1 = 2$.',
    },
    {
        theme: 'proprietes',
        q: 'Que vaut $\\int_3^1 f(x)\\,dx$ en fonction de $\\int_1^3 f(x)\\,dx$ ?',
        choix: ['Son opposé', 'La même chose', 'Son inverse', 'Zéro'],
        bonne: 0,
        explication: 'Échanger les bornes change le signe : $\\int_b^a f = -\\int_a^b f$.',
    },
    {
        theme: 'proprietes',
        q: 'Que vaut $\\int_{-2}^{2} x^3\\cos x\\,dx$ ?',
        saisie: ['0'],
        explication: '$x^3\\cos x$ est **impaire** (impaire × paire) et l’intervalle est symétrique : l’intégrale est nulle, sans aucun calcul.',
    },
    {
        theme: 'proprietes',
        q: 'Laquelle de ces égalités est **fausse** en général ?',
        choix: ['$\\int f g = \\int f \\cdot \\int g$', '$\\int (f + g) = \\int f + \\int g$', '$\\int 3f = 3\\int f$', '$\\int_a^a f = 0$'],
        bonne: 0,
        explication: 'L’intégrale est linéaire mais **pas multiplicative** : $\\int_0^1 x \\cdot x\\,dx = \\frac{1}{3}$ alors que $\\left(\\int_0^1 x\\,dx\\right)^2 = \\frac{1}{4}$.',
    },
    {
        theme: 'proprietes',
        q: 'Si $f \\le g$ sur $[a\\,;\\,b]$ avec $a < b$, alors…',
        choix: ['$\\int_a^b f \\le \\int_a^b g$', '$\\int_a^b f \\ge \\int_a^b g$', '$\\int_a^b f = \\int_a^b g$', 'on ne peut rien dire'],
        bonne: 0,
        explication: 'Croissance de l’intégrale : $g - f \\ge 0$ donc $\\int (g - f) \\ge 0$. Attention, il faut $a < b$.',
    },
    {
        theme: 'proprietes',
        q: 'Encadrer $\\int_0^1 e^{-x^2}dx$ sachant que $e^{-1} \\le e^{-x^2} \\le 1$ sur $[0\\,;\\,1]$ :',
        choix: ['$e^{-1} \\le I \\le 1$', '$0 \\le I \\le e^{-1}$', '$1 \\le I \\le e$', '$I = e^{-1}$'],
        bonne: 0,
        explication: 'On intègre l’encadrement sur un intervalle de longueur 1 : $e^{-1} \\times 1 \\le I \\le 1 \\times 1$. (En fait $I \\approx 0{,}7468$.)',
    },
    {
        theme: 'proprietes',
        q: 'Quelles affirmations sont vraies pour $f$ continue et $T$-périodique ?',
        choix: ['$\\int_a^{a+T} f$ ne dépend pas de $a$', '$\\int_0^{2T} f = 2\\int_0^T f$', '$\\int_0^T f = 0$', '$\\int_0^T f = T$'],
        bonne: [0, 1],
        explication: 'Sur une période, l’intégrale est la même où que l’on commence ; deux périodes donnent le double. Elle n’est nulle que pour une fonction de moyenne nulle (comme $\\sin$).',
    },
    gen('valeur-moyenne', 'proprietes'),

    // ------------------------------------------------------------------ 4. Primitives usuelles
    {
        theme: 'usuelles',
        q: 'Une primitive de $\\frac{1}{x}$ sur $]-\\infty\\,;\\,0[$ est…',
        choix: ['$\\ln|x|$', '$\\ln x$', '$-\\frac{1}{x^2}$', '$\\frac{1}{x^2}$'],
        bonne: 0,
        explication: '$\\ln x$ n’est pas définie pour $x < 0$ ; $\\ln|x| = \\ln(-x)$ a pour dérivée $\\frac{-1}{-x} = \\frac{1}{x}$.',
    },
    {
        theme: 'usuelles',
        q: 'Une primitive de $\\cos(3x)$ est…',
        choix: ['$\\frac{1}{3}\\sin(3x)$', '$3\\sin(3x)$', '$\\sin(3x)$', '$-\\frac{1}{3}\\sin(3x)$'],
        bonne: 0,
        explication: 'On dérive pour vérifier : $\\left(\\frac{1}{3}\\sin 3x\\right)\' = \\cos 3x$. Avec $3\\sin(3x)$ on obtiendrait $9\\cos 3x$.',
    },
    {
        theme: 'usuelles',
        q: 'Une primitive de $\\frac{1}{1 + x^2}$ est…',
        choix: ['$\\arctan x$', '$\\ln(1 + x^2)$', '$\\frac{1}{2x}\\ln(1 + x^2)$', '$\\arcsin x$'],
        bonne: 0,
        explication: '$(\\arctan x)\' = \\frac{1}{1+x^2}$. Le piège $\\ln(1 + x^2)$ a pour dérivée $\\frac{2x}{1+x^2}$.',
    },
    {
        theme: 'usuelles',
        q: 'Une primitive de $\\frac{1}{\\sqrt{x}}$ sur $]0\\,;\\,+\\infty[$ est…',
        choix: ['$2\\sqrt{x}$', '$\\frac{1}{2}\\sqrt{x}$', '$\\ln\\sqrt{x}$', '$-\\frac{1}{2x\\sqrt{x}}$'],
        bonne: 0,
        explication: '$x^{-1/2}$ a pour primitive $\\frac{x^{1/2}}{1/2} = 2\\sqrt{x}$.',
    },
    {
        theme: 'usuelles',
        q: 'Une primitive de $\\tan x$ sur $]-\\frac{\\pi}{2}\\,;\\,\\frac{\\pi}{2}[$ est…',
        choix: ['$-\\ln|\\cos x|$', '$\\ln|\\cos x|$', '$\\frac{1}{\\cos^2 x}$', '$\\ln|\\sin x|$'],
        bonne: 0,
        explication: '$\\tan x = \\frac{\\sin x}{\\cos x} = -\\frac{u\'}{u}$ avec $u = \\cos x$.',
    },
    {
        theme: 'usuelles',
        q: 'Une primitive de $x\\,e^{x^2}$ est…',
        choix: ['$\\frac{1}{2}e^{x^2}$', '$e^{x^2}$', '$\\frac{x^2}{2}e^{x^2}$', '$2x\\,e^{x^2}$'],
        bonne: 0,
        explication: 'Il manque juste le facteur 2 pour avoir $u\'e^u$ avec $u = x^2$ : $x e^{x^2} = \\frac{1}{2}(2x)e^{x^2}$.',
    },
    {
        theme: 'usuelles',
        q: 'Une primitive de $e^{-2x}$ est…',
        choix: ['$-\\frac{1}{2}e^{-2x}$', '$-2e^{-2x}$', '$e^{-2x}$', '$\\frac{1}{2}e^{-2x}$'],
        bonne: 0,
        explication: '$\\int e^{kx}dx = \\frac{e^{kx}}{k}$ avec $k = -2$.',
    },
    gen('reconnaitre-forme', 'usuelles', 0),
    gen('reconnaitre-forme', 'usuelles', 1),

    // ------------------------------------------------------------------ 5. IPP
    {
        theme: 'ipp',
        q: 'La formule d’intégration par parties sur $[a\\,;\\,b]$ s’écrit…',
        choix: [
            '$\\int_a^b u v\' = [uv]_a^b - \\int_a^b u\' v$',
            '$\\int_a^b u v\' = [uv]_a^b + \\int_a^b u\' v$',
            '$\\int_a^b u v\' = u\'v - \\int_a^b uv$',
            '$\\int_a^b u v\' = \\int_a^b u \\cdot \\int_a^b v\'$',
        ],
        bonne: 0,
        explication: 'Elle vient de $(uv)\' = u\'v + uv\'$, que l’on intègre de $a$ à $b$.',
    },
    {
        theme: 'ipp',
        q: 'Pour $\\int x\\ln x\\,dx$, quel choix fonctionne ?',
        choix: ['$u = \\ln x$, $v\' = x$', '$u = x$, $v\' = \\ln x$', '$u = x\\ln x$, $v\' = 1$', 'Aucune IPP ne marche'],
        bonne: 0,
        explication: 'On dérive le logarithme (il devient $\\frac{1}{x}$, plus simple) et on intègre $x$ en $\\frac{x^2}{2}$. Règle ALPES : **L**ogarithme avant **P**olynôme.',
    },
    {
        theme: 'ipp',
        q: 'Une primitive de $\\ln x$ est…',
        choix: ['$x\\ln x - x$', '$\\frac{1}{x}$', '$x\\ln x$', '$\\frac{(\\ln x)^2}{2}$'],
        bonne: 0,
        explication: 'IPP avec $u = \\ln x$, $v\' = 1$ : $x\\ln x - \\int x \\cdot \\frac{1}{x}dx = x\\ln x - x$.',
    },
    {
        theme: 'ipp',
        q: 'Pour $\\int x^2 e^{x}dx$, combien d’IPP successives faut-il (en dérivant le polynôme) ?',
        choix: ['2', '1', '3', 'Une infinité'],
        bonne: 0,
        explication: 'Chaque IPP fait baisser le degré du polynôme de 1 : $x^2 \\to 2x \\to 2$. Après deux IPP il ne reste que $\\int 2e^x$.',
    },
    {
        theme: 'ipp',
        q: 'Pour $I = \\int_0^{\\pi} e^x\\sin x\\,dx$, deux IPP donnent $I = e^{\\pi} + 1 - I$. Que vaut $I$ ?',
        choix: ['$\\frac{e^{\\pi} + 1}{2}$', '$e^{\\pi} + 1$', '$0$', 'On ne peut pas conclure : on tourne en rond'],
        bonne: 0,
        explication: 'IPP « en boucle » : on retrouve $I$ dans le membre de droite, mais avec un signe moins. On résout l’équation : $2I = e^\\pi + 1$, donc $I = \\frac{e^\\pi + 1}{2}$.',
    },
    {
        theme: 'ipp',
        q: 'Que vaut $\\int_0^1 x e^x\\,dx$ ?',
        saisie: ['1'],
        explication: '$[(x - 1)e^x]_0^1 = 0 - (-1) = 1$.',
    },
    {
        theme: 'ipp',
        q: 'Pour $\\int \\arctan x\\,dx$, quel choix est le bon ?',
        choix: ['$u = \\arctan x$, $v\' = 1$', '$u = 1$, $v\' = \\arctan x$', '$u = x$, $v\' = \\arctan x$', 'Un changement de variable $t = \\arctan x$ suffit'],
        bonne: 0,
        explication: 'Comme pour $\\ln$, on fait apparaître un « $1$ » caché : $\\int \\arctan x = x\\arctan x - \\int \\frac{x}{1+x^2} = x\\arctan x - \\frac{1}{2}\\ln(1 + x^2)$.',
    },
    gen('ipp-x-exp', 'ipp'),

    // ------------------------------------------------------------------ 6. Changement de variable
    {
        theme: 'changement',
        q: 'Dans $\\int_0^1 \\frac{e^x}{1 + e^x}dx$, on pose $t = e^x$. Quelles sont les nouvelles bornes ?',
        choix: ['de $1$ à $e$', 'de $0$ à $1$', 'de $0$ à $e$', 'de $1$ à $e^e$'],
        bonne: 0,
        explication: '$x = 0 \\Rightarrow t = e^0 = 1$ et $x = 1 \\Rightarrow t = e$. On n’oublie jamais de changer les bornes !',
    },
    {
        theme: 'changement',
        q: 'Avec $t = \\sqrt{x}$ (donc $x = t^2$), par quoi remplace-t-on $dx$ ?',
        choix: ['$2t\\,dt$', '$\\frac{dt}{2t}$', '$dt$', '$t^2\\,dt$'],
        bonne: 0,
        explication: '$x = t^2$ donne $dx = 2t\\,dt$.',
    },
    {
        theme: 'changement',
        q: 'Pour calculer $\\int_0^1 \\sqrt{1 - x^2}\\,dx$, quel changement est adapté ?',
        choix: ['$x = \\sin\\theta$', '$t = 1 - x^2$', '$x = e^t$', '$t = \\sqrt{x}$'],
        bonne: 0,
        explication: '$\\sqrt{1 - \\sin^2\\theta} = \\cos\\theta$ : la racine disparaît. On obtient $\\frac{\\pi}{4}$, le quart de l’aire du disque unité.',
    },
    {
        theme: 'changement',
        q: 'Que vaut $\\int_0^1 \\sqrt{1 - x^2}\\,dx$ ?',
        choix: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$1$', '$\\frac{2}{3}$'],
        bonne: 0,
        explication: 'C’est l’aire d’un quart de disque de rayon 1 : $\\frac{\\pi \\cdot 1^2}{4}$.',
    },
    {
        theme: 'changement',
        q: 'Le changement de variable $t = \\varphi(x)$ exige que $\\varphi$ soit…',
        choix: ['de classe $C^1$ sur l’intervalle', 'linéaire', 'positive', 'périodique'],
        bonne: 0,
        explication: 'La formule $\\int_a^b f(\\varphi(x))\\varphi\'(x)dx = \\int_{\\varphi(a)}^{\\varphi(b)} f(t)dt$ demande $\\varphi$ dérivable à dérivée continue (et $f$ continue).',
    },
    {
        theme: 'changement',
        q: 'Que vaut $\\int_0^{\\pi/2} \\sin x \\cos^3 x\\,dx$ ?',
        saisie: ['1/4', '0,25', '0.25'],
        explication: 'Avec $t = \\cos x$, $dt = -\\sin x\\,dx$ : $\\int_1^0 -t^3dt = \\int_0^1 t^3 dt = \\frac{1}{4}$.',
    },
    gen('bornes-changement', 'changement'),

    // ------------------------------------------------------------------ 7. Fractions rationnelles et trigonométrie
    {
        theme: 'rationnelles',
        q: 'Quelle est la forme de la décomposition de $\\frac{1}{(x-1)^2(x+2)}$ ?',
        choix: [
            '$\\frac{A}{x-1} + \\frac{B}{(x-1)^2} + \\frac{C}{x+2}$',
            '$\\frac{A}{(x-1)^2} + \\frac{C}{x+2}$',
            '$\\frac{A}{x-1} + \\frac{C}{x+2}$',
            '$\\frac{Ax + B}{(x-1)^2(x+2)}$',
        ],
        bonne: 0,
        explication: 'Un pôle double $(x-1)^2$ apporte **deux** termes : $\\frac{A}{x-1}$ et $\\frac{B}{(x-1)^2}$.',
    },
    {
        theme: 'rationnelles',
        q: 'Une primitive de $\\frac{1}{x^2 + 4}$ est…',
        choix: ['$\\frac{1}{2}\\arctan\\frac{x}{2}$', '$\\arctan\\frac{x}{2}$', '$\\frac{1}{4}\\arctan x$', '$\\ln(x^2 + 4)$'],
        bonne: 0,
        explication: '$\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\arctan\\frac{x}{a}$ avec $a = 2$.',
    },
    {
        theme: 'rationnelles',
        q: 'Avant de décomposer $\\frac{x^3 + 1}{x^2 - 1}$ en éléments simples, il faut d’abord…',
        choix: ['faire la division euclidienne', 'dériver le numérateur', 'poser $t = x^2$', 'rien, on décompose directement'],
        bonne: 0,
        explication: 'Le degré du numérateur (3) dépasse celui du dénominateur (2) : on extrait d’abord la partie entière par division euclidienne.',
    },
    {
        theme: 'rationnelles',
        q: 'Comment linéariser $\\cos^2 x$ ?',
        choix: ['$\\frac{1 + \\cos 2x}{2}$', '$\\frac{1 - \\cos 2x}{2}$', '$2\\cos x$', '$\\cos(x^2)$'],
        bonne: 0,
        explication: 'De $\\cos 2x = 2\\cos^2 x - 1$. Et $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$.',
    },
    {
        theme: 'rationnelles',
        q: 'Que vaut $\\int_0^{\\pi} \\sin^2 x\\,dx$ ?',
        choix: ['$\\frac{\\pi}{2}$', '$\\pi$', '$0$', '$1$'],
        bonne: 0,
        explication: '$\\int_0^\\pi \\frac{1 - \\cos 2x}{2}dx = \\frac{\\pi}{2} - \\left[\\frac{\\sin 2x}{4}\\right]_0^\\pi = \\frac{\\pi}{2}$.',
    },
    {
        theme: 'rationnelles',
        q: 'Avec $t = \\tan\\frac{x}{2}$, par quoi remplace-t-on $\\cos x$ ?',
        choix: ['$\\frac{1 - t^2}{1 + t^2}$', '$\\frac{2t}{1 + t^2}$', '$\\frac{2}{1 + t^2}$', '$\\sqrt{1 - t^2}$'],
        bonne: 0,
        explication: '$\\cos x = \\frac{1-t^2}{1+t^2}$, $\\sin x = \\frac{2t}{1+t^2}$ et $dx = \\frac{2\\,dt}{1+t^2}$ : toute fraction en $\\cos$, $\\sin$ devient une fraction rationnelle en $t$.',
    },
    gen('elements-simples', 'rationnelles', 0),
    gen('elements-simples', 'rationnelles', 1),

    // ------------------------------------------------------------------ 8. Impropres
    {
        theme: 'impropres',
        q: '$\\int_0^1 \\frac{dt}{\\sqrt{t}}$…',
        choix: ['converge et vaut 2', 'diverge', 'converge et vaut 1', 'converge et vaut $\\frac{1}{2}$'],
        bonne: 0,
        explication: 'En 0, $\\int \\frac{dt}{t^\\alpha}$ converge si $\\alpha < 1$ ; ici $\\alpha = \\frac{1}{2}$ et $[2\\sqrt{t}]_0^1 = 2$.',
    },
    {
        theme: 'impropres',
        q: '$\\int_1^{+\\infty} \\frac{dt}{t}$…',
        choix: ['diverge', 'converge et vaut 1', 'converge et vaut 0', 'converge et vaut $\\ln 2$'],
        bonne: 0,
        explication: '$\\int_1^X \\frac{dt}{t} = \\ln X \\to +\\infty$. C’est le cas limite $\\alpha = 1$, qui diverge **aux deux bornes**.',
    },
    {
        theme: 'impropres',
        q: 'Que vaut $\\int_0^{+\\infty} e^{-t}dt$ ?',
        saisie: ['1'],
        explication: '$\\int_0^X e^{-t}dt = 1 - e^{-X} \\to 1$.',
    },
    {
        theme: 'impropres',
        q: 'Pour étudier $\\int_1^{+\\infty} \\frac{dt}{t^2 + \\sqrt{t}}$, quel argument conclut ?',
        choix: [
            'Comparaison : $0 \\le \\frac{1}{t^2 + \\sqrt t} \\le \\frac{1}{t^2}$ qui est intégrable',
            'La fonction tend vers 0, donc l’intégrale converge',
            'On calcule une primitive explicite',
            'Elle diverge car $\\sqrt t \\to +\\infty$',
        ],
        bonne: 0,
        explication: 'Critère de comparaison pour des fonctions positives. Attention : « $f \\to 0$ » ne suffit **jamais** (contre-exemple $\\frac{1}{t}$).',
    },
    {
        theme: 'impropres',
        q: 'Quelles intégrales convergent ?',
        choix: ['$\\int_1^{+\\infty} \\frac{dt}{t^3}$', '$\\int_0^1 \\frac{dt}{t^2}$', '$\\int_0^1 \\ln t\\,dt$', '$\\int_1^{+\\infty} \\frac{dt}{\\sqrt t}$'],
        bonne: [0, 2],
        explication: '$\\frac{1}{t^3}$ en $+\\infty$ : $\\alpha = 3 > 1$, converge. $\\frac{1}{t^2}$ en $0$ : $\\alpha = 2 \\ge 1$, diverge. $\\int_0^1 \\ln t = [t\\ln t - t]_0^1 = -1$ converge. $\\frac{1}{\\sqrt t}$ en $+\\infty$ : $\\alpha = \\frac{1}{2} \\le 1$, diverge.',
    },
    {
        theme: 'impropres',
        q: 'Une densité de probabilité $f$ doit vérifier…',
        choix: ['$\\int_{-\\infty}^{+\\infty} f = 1$', '$\\int_{-\\infty}^{+\\infty} f = 0$', '$f \\le 1$', '$f(0) = 1$'],
        bonne: 0,
        explication: 'C’est une intégrale impropre (bornes infinies) qui doit converger et valoir 1. $f$ peut dépasser 1.',
    },
    gen('riemann-infini', 'impropres', 0),
    gen('riemann-infini', 'impropres', 1),

    // ------------------------------------------------------------------ 9. Applications
    {
        theme: 'applications',
        q: 'Aire entre $y = x$ et $y = x^2$ pour $x \\in [0\\,;\\,1]$ ?',
        saisie: ['1/6'],
        explication: 'Sur $[0\\,;\\,1]$, $x \\ge x^2$ : $\\int_0^1 (x - x^2)dx = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.',
    },
    {
        theme: 'applications',
        q: 'Le volume du solide obtenu en faisant tourner $y = f(x)$, $x \\in [a\\,;\\,b]$, autour de l’axe des abscisses vaut…',
        choix: ['$\\pi\\int_a^b f(x)^2dx$', '$2\\pi\\int_a^b f(x)dx$', '$\\int_a^b \\pi f(x)\\,dx$', '$\\pi\\left(\\int_a^b f\\right)^2$'],
        bonne: 0,
        explication: 'On empile des disques de rayon $f(x)$ et d’épaisseur $dx$ : volume $\\pi f(x)^2dx$ chacun.',
    },
    {
        theme: 'applications',
        q: 'La valeur efficace d’une tension $u(t) = U_m\\sin(\\omega t)$ vaut…',
        choix: ['$\\frac{U_m}{\\sqrt 2}$', '$\\frac{U_m}{2}$', '$0$', '$U_m\\sqrt 2$'],
        bonne: 0,
        explication: '$U_{\\text{eff}}^2 = \\frac{1}{T}\\int_0^T U_m^2\\sin^2 = \\frac{U_m^2}{2}$ (la moyenne de $\\sin^2$ sur une période vaut $\\frac{1}{2}$).',
    },
    {
        theme: 'applications',
        q: 'Quelle méthode d’intégration numérique est **exacte** pour tous les polynômes de degré 3 ?',
        choix: ['Simpson', 'Trapèzes', 'Rectangles à gauche', 'Point milieu'],
        bonne: 0,
        explication: 'Simpson approche $f$ par des paraboles, mais par symétrie l’erreur sur un terme en $x^3$ s’annule aussi. Trapèzes et point milieu ne sont exacts que jusqu’au degré 1.',
    },
    {
        theme: 'applications',
        q: 'En divisant le pas $h$ par 2, l’erreur de la méthode des trapèzes est environ…',
        choix: ['divisée par 4', 'divisée par 2', 'divisée par 16', 'inchangée'],
        bonne: 0,
        explication: 'L’erreur des trapèzes est en $O(h^2)$. Rectangles : $O(h)$ ; Simpson : $O(h^4)$ (divisée par 16).',
    },
    {
        theme: 'applications',
        q: 'Une voiture roule à la vitesse $v(t) = 2t$ m/s. Quelle distance parcourt-elle entre $t = 0$ et $t = 5$ s ?',
        saisie: ['25', '25 m'],
        explication: 'La distance est l’intégrale de la vitesse : $\\int_0^5 2t\\,dt = [t^2]_0^5 = 25$ m.',
    },
];

export const quizDe = (theme: Theme) => questions.filter((q) => q.theme === theme);

/** Entraînement illimité : uniquement des questions générées (deux tirages de chaque générateur). */
export const entrainement: Question[] = Object.keys(generateurs).flatMap((nom) =>
    [10, 11].map((k) => tirage('integrales', nom, generateurs, undefined, k)),
);

export const cartes: Carte[] = [
    {theme: 'Primitives', recto: '$\\int x^n\\,dx$ ($n \\ne -1$)', verso: '$\\frac{x^{n+1}}{n+1} + C$'},
    {theme: 'Primitives', recto: '$\\int \\frac{dx}{x}$', verso: '$\\ln|x| + C$'},
    {theme: 'Primitives', recto: '$\\int e^{kx}dx$', verso: '$\\frac{e^{kx}}{k} + C$'},
    {theme: 'Primitives', recto: '$\\int \\cos(kx)\\,dx$', verso: '$\\frac{\\sin(kx)}{k} + C$'},
    {theme: 'Primitives', recto: '$\\int \\sin(kx)\\,dx$', verso: '$-\\frac{\\cos(kx)}{k} + C$'},
    {theme: 'Primitives', recto: '$\\int \\frac{dx}{\\cos^2 x}$', verso: '$\\tan x + C$'},
    {theme: 'Primitives', recto: '$\\int \\frac{dx}{1 + x^2}$', verso: '$\\arctan x + C$'},
    {theme: 'Primitives', recto: '$\\int \\frac{dx}{\\sqrt{1 - x^2}}$', verso: '$\\arcsin x + C$'},
    {theme: 'Primitives', recto: '$\\int \\frac{dx}{\\sqrt{x}}$', verso: '$2\\sqrt{x} + C$'},
    {theme: 'Primitives', recto: '$\\int \\ln x\\,dx$', verso: '$x\\ln x - x + C$ (IPP)'},
    {theme: 'Primitives', recto: '$\\int \\tan x\\,dx$', verso: '$-\\ln|\\cos x| + C$'},
    {theme: 'Primitives', recto: '$\\int \\frac{dx}{x^2 + a^2}$', verso: '$\\frac{1}{a}\\arctan\\frac{x}{a} + C$'},
    {theme: 'Formes composées', recto: '$\\int u\'u^n$', verso: '$\\frac{u^{n+1}}{n+1} + C$'},
    {theme: 'Formes composées', recto: '$\\int \\frac{u\'}{u}$', verso: '$\\ln|u| + C$'},
    {theme: 'Formes composées', recto: '$\\int u\'e^u$', verso: '$e^u + C$'},
    {theme: 'Formes composées', recto: '$\\int \\frac{u\'}{\\sqrt{u}}$', verso: '$2\\sqrt{u} + C$'},
    {theme: 'Formes composées', recto: '$\\int \\frac{u\'}{1 + u^2}$', verso: '$\\arctan u + C$'},
    {theme: 'Formes composées', recto: '$\\int u\'\\cos u$', verso: '$\\sin u + C$'},
    {theme: 'Théorèmes', recto: 'Théorème fondamental', verso: 'Si $f$ est continue, $x \\mapsto \\int_a^x f(t)dt$ est la primitive de $f$ qui s’annule en $a$ ; et $\\int_a^b f = F(b) - F(a)$.'},
    {theme: 'Théorèmes', recto: 'Intégration par parties', verso: '$\\int_a^b uv\' = [uv]_a^b - \\int_a^b u\'v$'},
    {theme: 'Théorèmes', recto: 'Changement de variable', verso: '$\\int_a^b f(\\varphi(x))\\varphi\'(x)dx = \\int_{\\varphi(a)}^{\\varphi(b)} f(t)dt$'},
    {theme: 'Théorèmes', recto: 'Chasles', verso: '$\\int_a^b f + \\int_b^c f = \\int_a^c f$'},
    {theme: 'Théorèmes', recto: 'Valeur moyenne de $f$ sur $[a\\,;\\,b]$', verso: '$\\mu = \\frac{1}{b - a}\\int_a^b f(x)dx$'},
    {theme: 'Théorèmes', recto: 'Riemann en $+\\infty$ : $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$', verso: 'Converge si et seulement si $\\alpha > 1$ (vaut alors $\\frac{1}{\\alpha - 1}$).'},
    {theme: 'Théorèmes', recto: 'Riemann en $0$ : $\\int_0^1 \\frac{dt}{t^\\alpha}$', verso: 'Converge si et seulement si $\\alpha < 1$ (vaut alors $\\frac{1}{1 - \\alpha}$).'},
    {theme: 'Trigonométrie', recto: '$\\cos^2 x$ linéarisé', verso: '$\\frac{1 + \\cos 2x}{2}$'},
    {theme: 'Trigonométrie', recto: '$\\sin^2 x$ linéarisé', verso: '$\\frac{1 - \\cos 2x}{2}$'},
    {theme: 'Trigonométrie', recto: '$t = \\tan\\frac{x}{2}$', verso: '$\\cos x = \\frac{1 - t^2}{1 + t^2}$, $\\sin x = \\frac{2t}{1 + t^2}$, $dx = \\frac{2\\,dt}{1 + t^2}$'},
];

export const themesCartes = {
    Primitives: 'Primitives usuelles',
    'Formes composées': 'Formes composées',
    Théorèmes: 'Théorèmes et formules',
    Trigonométrie: 'Trigonométrie',
};

export const checklist: ElementChecklist[] = [
    {texte: 'Je sais expliquer pourquoi une intégrale est une aire **algébrique**.', lien: '/cours/integrales/l-idee-aire-et-sommes-de-riemann/'},
    {texte: 'Je sais écrire une somme de Riemann et reconnaître sa limite.', lien: '/cours/integrales/l-idee-aire-et-sommes-de-riemann/'},
    {texte: 'Je sais dériver $x \\mapsto \\int_a^{u(x)} f(t)dt$.', lien: '/cours/integrales/primitives-et-theoreme-fondamental/'},
    {texte: 'Je vérifie toujours une primitive en la dérivant.', lien: '/cours/integrales/primitives-et-theoreme-fondamental/'},
    {texte: 'J’utilise la parité ou la périodicité avant de calculer.', lien: '/cours/integrales/proprietes-de-l-integrale/'},
    {texte: 'Je connais le tableau des primitives usuelles par cœur.', lien: '/cours/integrales/primitives-usuelles-et-reconnaissance/'},
    {texte: 'Je reconnais les formes $u\'u^n$, $\\frac{u\'}{u}$, $u\'e^u$, $\\frac{u\'}{1 + u^2}$.', lien: '/cours/integrales/primitives-usuelles-et-reconnaissance/'},
    {texte: 'Je sais choisir $u$ et $v\'$ dans une IPP (règle ALPES).', lien: '/cours/integrales/integration-par-parties/'},
    {texte: 'Je change **les bornes et** $dx$ dans un changement de variable.', lien: '/cours/integrales/changement-de-variable/'},
    {texte: 'Je sais décomposer une fraction rationnelle en éléments simples.', lien: '/cours/integrales/fractions-rationnelles-et-trigonometrie/'},
    {texte: 'Je sais linéariser $\\cos^2$, $\\sin^2$ et $\\sin\\cos$.', lien: '/cours/integrales/fractions-rationnelles-et-trigonometrie/'},
    {texte: 'Je connais les intégrales de Riemann et les critères de comparaison.', lien: '/cours/integrales/integrales-impropres/'},
    {texte: 'Je sais calculer une aire entre deux courbes, une valeur moyenne et un volume de révolution.', lien: '/cours/integrales/applications/'},
    {texte: 'Je sais appliquer les méthodes des trapèzes et de Simpson.', lien: '/cours/integrales/applications/'},
];
