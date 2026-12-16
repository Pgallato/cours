---
source: 7ee070fa6affc5f185cdef054355ef4c4e7555bd
---

Un microprocesseur est construit à partir de briques de logique numérique : des portes, des bascules, des registres et des mémoires. Ce chapitre les rappelle, avant de retracer brièvement l'histoire des microprocesseurs.

## Les portes logiques

Il y a quatre portes de base, chacune avec son équation.

La porte AND, ou ET : X égale A point B. Sa sortie vaut 1 quand A et B valent 1 tous les deux.

La porte OR, ou OU : X égale A plus B. Sa sortie vaut 1 quand A ou B vaut 1.

La porte NOT, ou NON : X égale A barre, c'est-à-dire le complément de A. Sa sortie vaut 1 quand A vaut 0.

La porte XOR, ou OU exclusif : X égale A ou exclusif B. Sa sortie vaut 1 quand A et B sont différents.

La figure de cette partie montre les symboles normalisés américains de ces quatre portes, avec les entrées A et B à gauche et la sortie X à droite.

## La bascule D

Définition : la bascule D, en anglais D flip-flop. Une bascule D recopie son entrée D sur sa sortie Q au front montant de l'horloge, notée C L K, puis elle conserve cette valeur jusqu'au front suivant. C'est donc un élément de mémoire d'un bit. Elle dispose aussi d'une sortie complémentée, Q barre.

Le cours prend l'exemple du circuit S N 74 H C 574 de Texas Instruments, qui regroupe huit bascules D à sortie trois états. Sa table de fonctionnement, pour chaque bascule, fait intervenir l'entrée O E barre : c'est l'entrée de validation des sorties, active à l'état bas.

Cette table a quatre lignes. Première ligne : O E barre au niveau bas, front montant d'horloge, D au niveau haut : la sortie Q passe au niveau haut. Deuxième ligne : O E barre bas, front montant, D bas : Q passe au niveau bas. Troisième ligne : O E barre bas, horloge stable au niveau haut ou au niveau bas, D quelconque : Q garde sa valeur précédente, notée Q zéro. Quatrième ligne : O E barre au niveau haut, horloge et D quelconques : la sortie est en haute impédance, notée Z.

Autrement dit, lorsque O E barre est à l'état bas, un front montant d'horloge recopie D sur Q, et en l'absence de front la sortie garde sa valeur précédente. Lorsque O E barre est à l'état haut, la sortie est en haute impédance, quel que soit l'état des autres entrées.

Une animation permet de parcourir cette table instant par instant, en voyant quelle ligne s'applique à chaque moment.

### Comment lire cette table

Les datasheets utilisent des abréviations qu'il faut connaître avant de lire la table. H signifie niveau haut, de l'anglais High : c'est le 1 logique. L signifie niveau bas, Low : c'est le 0 logique. La flèche vers le haut désigne le front montant, l'instant précis où l'horloge passe du niveau bas au niveau haut. X veut dire indifférent, en anglais don't care : la valeur de cette entrée n'a aucune influence. Z désigne la haute impédance : la sortie est déconnectée du circuit, comme si le fil était coupé. Enfin, Q zéro, c'est la valeur que Q avait avant : la bascule ne change pas.

Chaque ligne se lit comme une phrase du type « si telle condition, alors la sortie vaut… ».

Ligne un : les sorties sont validées, puisque O E barre est au niveau bas, l'horloge vient de monter et D vaut 1. La bascule mémorise 1 : Q devient haut.

Ligne deux : même situation, mais D vaut 0. La bascule mémorise 0 : Q devient bas.

Ligne trois : les sorties sont validées, mais l'horloge n'a pas de front, elle reste haute ou reste basse. Peu importe D : rien n'est recopié, et Q garde son ancienne valeur. C'est cette ligne qui fait de la bascule une mémoire.

Ligne quatre : O E barre est au niveau haut, donc les sorties sont coupées. Peu importe l'horloge et D : Q est en haute impédance. La bascule mémorise toujours en interne, mais elle ne parle plus sur le bus.

Remarque : la barre sur O E signifie « actif à l'état bas ». Les sorties sont activées quand O E barre est au niveau bas, et coupées quand il est au niveau haut. Ce n'est pas intuitif, d'où le piège : la ligne « niveau haut, donc Z » veut dire « sorties désactivées ».

Il faut donc distinguer deux idées indépendantes. Quand la bascule mémorise : seulement au front montant, c'est ce que décrivent les lignes un à trois. Et si elle montre sa valeur à l'extérieur : seulement quand O E barre est au niveau bas, c'est la ligne quatre.

Un exemple : le déroulé dans le temps. On suppose O E barre au niveau bas en permanence, et Q égal à 0 au départ. À l'instant un, l'horloge est basse et D vaut 1 : pas de front, D est ignoré, Q reste à 0. À l'instant deux, front montant avec D égal à 1 : D est recopié, Q passe à 1. À l'instant trois, l'horloge est haute et D passe à 0 : pas de front, donc Q reste à 1 malgré le changement de D. À l'instant quatre, l'horloge redescend : un front descendant ne compte pas, Q reste à 1. À l'instant cinq, nouveau front montant avec D égal à 0 : D est recopié, Q passe à 0. Si l'on passait ensuite O E barre au niveau haut, Q passerait en haute impédance, quelle que soit sa valeur mémorisée.

## Le registre

Définition : un registre de n bits est formé de n bascules D qui partagent la même horloge. Dans l'exemple du cours, quatre bascules mémorisent les entrées D zéro à D trois sur les sorties Q zéro à Q trois lorsqu'on active le signal commun appelé « Mémo » : on obtient des entrées mémorisées.

La figure de cette partie montre ce registre de 4 bits : quatre bascules D empilées, chaque entrée arrivant sur l'entrée D d'une bascule, et le signal Mémo relié à l'horloge des quatre bascules.

Le cours montre aussi le symbole compact d'un registre de 4 bits : une entrée de données D sur 4 bits, une entrée d'écriture W E, pour write enable, commandée par le signal « Mem », et la sortie Q sur 4 bits.

## La mémoire

Une mémoire RAM est un ensemble de registres, appelés les mots, dont un seul est sélectionné à la fois par une adresse. Le cours montre une RAM de 4 mots de 4 bits, dite RAM 4 fois 4. L'adresse A, de 0 à 3, choisit le mot. L'entrée Write enable autorise l'écriture du mot sélectionné. L'entrée Output enable autorise la lecture du mot sélectionné sur la sortie. Et l'horloge, notée C 1, cadence l'écriture.

Un composant réel est cité en exemple : la mémoire statique Cypress C Y 62128 E, d'un mégabit, organisée en 128 K mots de 8 bits.

## Cartographie mémoire : exemple du Cortex-M0

Définition : la cartographie mémoire, en anglais memory map, indique quelle zone de l'espace d'adressage du processeur est occupée par quel type de ressource : le code, la mémoire vive, les périphériques, ou une zone réservée.

La figure de cette partie montre le début de la cartographie mémoire d'un Cortex M zéro, sous forme de zones empilées. La région zéro, à partir de l'adresse zéro, contient le code. La région un, à partir de deux zéro zéro zéro, zéro zéro zéro zéro hexa, commence par la SRAM, puis elle est réservée. La région deux, à partir de quatre zéro zéro zéro, zéro zéro zéro zéro hexa, commence par les périphériques, puis elle est réservée. Les régions trois et quatre, qui commencent à six zéro zéro zéro, zéro zéro zéro zéro hexa et à huit zéro zéro zéro, zéro zéro zéro zéro hexa, sont réservées.

## Un peu d’histoire

### Le premier microprocesseur : l’Intel 4004

Le premier microprocesseur est l'Intel 4004, sorti en 1971. C'est un processeur 4 bits, destiné à équiper des calculatrices de bureau. Il compte 2250 transistors et il est cadencé à 740 kilohertz. Il possède 46 instructions, fait une addition entre registres en 8 microsecondes, adresse 4 kilo-octets de ROM et 640 octets de RAM, et dispose de 16 registres de 4 bits.

### Le premier 8 bits : l’Intel 8008

L'Intel 8008, sorti en 1972, est le premier microprocesseur 8 bits. Il compte 48 instructions, additionne deux registres en 12,5 à 20 microsecondes, adresse 16 kilo-octets, possède 7 registres de 8 bits et 3500 transistors, et il est cadencé à 500 kilohertz.

### Aujourd’hui

Un processeur actuel comme le Core i9 contient plus de 3 milliards de transistors, fonctionne sur 64 bits et est cadencé à plus de 5 gigahertz.

## Fiche récapitulative

À retenir.

Les portes : AND, X égale A point B ; OR, X égale A plus B ; NOT, X égale A barre ; XOR, X égale A ou exclusif B.

La bascule D recopie D sur Q au front montant de l'horloge, et sinon garde sa valeur précédente. Sa sortie est trois états : elle passe en haute impédance quand O E barre est au niveau haut.

Un registre, c'est n bascules D sur une horloge commune : un mot de n bits mémorisé.

Une mémoire est un ensemble de mots sélectionnés par une adresse, avec Write enable pour écrire et Output enable pour lire.

Sur le Cortex M zéro : le code commence à l'adresse zéro, la SRAM à deux zéro zéro zéro, zéro zéro zéro zéro hexa, et les périphériques à quatre zéro zéro zéro, zéro zéro zéro zéro hexa.

Côté histoire : l'Intel 4004, en 1971, est un 4 bits de 2250 transistors à 740 kilohertz. L'Intel 8008, en 1972, est le premier 8 bits, avec 3500 transistors. Le Core i9 est un 64 bits de plus de 3 milliards de transistors, cadencé à plus de 5 gigahertz.
