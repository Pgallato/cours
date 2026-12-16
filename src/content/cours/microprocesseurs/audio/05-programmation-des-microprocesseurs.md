---
source: 7128cc58bf7f91767fcc3019dd096b3bd0cc6aac
---

## De l’algorithme au langage machine

Chaque étape d'un algorithme est réalisée par une ou plusieurs instructions, écrites dans un langage de programmation choisi ou imposé. On distingue trois niveaux de langage.

Définition : le langage machine. C'est le seul langage compris par les microprocesseurs. Chaque instruction y est codée en hexadécimal, ou en binaire, et stockée dans la mémoire programme. Son inconvénient est d'être très difficile à utiliser directement.

Définition : le langage assembleur. L'assembleur remplace le code machine par des mnémoniques, plus lisibles et plus pratiques pour le programmeur. Il a pour inconvénients de ne pas être universel, et de devenir lourd dès que l'algorithme est complexe.

Définition : les langages évolués, ou de haut niveau, comme le C, le C plus plus ou Java. Ils sont plus simples à utiliser pour le programmeur. En contrepartie, l'exécution est plus lente, et les programmes obtenus sont souvent plus longs.

## Les niveaux de langage

Les niveaux de langage s'empilent comme une pyramide, du matériel jusqu'au haut niveau.

À la base, le matériel informatique, la machine : l'unité centrale, les mémoires vives et mortes, les disques durs, les entrées et les sorties. Au-dessus, le langage machine : du code binaire, fait de 0 et de 1, qui dépend de la machine. Puis le langage assembleur, qui utilise des termes anglais pour représenter le code binaire, et qui dépend lui aussi de la machine. Au sommet, les langages de haut niveau, proches des langages courants, et portables.

En langage machine, on écrit directement le binaire, illisible pour un humain et propre à chaque microprocesseur : c'est ce code qu'on programme dans la mémoire du microcontrôleur et que le CPU exécute.

En assembleur, le programme est lisible par un humain, mais reste propre à chaque microprocesseur. Il est compilé en code exécutable, binaire ou hexadécimal.

En langage de haut niveau, le programme est portable : le même code sert sur plusieurs microprocesseurs.

Un exemple : l'avantage de la programmation de haut niveau. Sur un PIC, une seule ligne de C, TRIS A égale zéro, qui configure les broches du port A en sorties, devient trois instructions en assembleur : deux instructions qui positionnent des bits du registre STATUS, l'une à 1 et l'autre à 0, puis une instruction qui met le registre TRIS A à zéro. De la même façon, chaque ligne d'un programme écrit en Basic se décompose en plusieurs instructions assembleur lors de la compilation.

## La chaîne de compilation

La figure de cette partie montre la chaîne de compilation, des fichiers source jusqu'au fichier programmé dans le microcontrôleur.

Les fichiers source en C, d'extension point c ou point c p p, passent par le compilateur C. Celui-ci effectue le prétraitement, ou preprocess, l'analyse, ou parse, la génération de code, puis l'assemblage, et il produit des fichiers objets, d'extension point o b j.

Les fichiers source en assembleur, d'extension point a s m, passent par l'assembleur, qui produit lui aussi des fichiers objets.

L'éditeur de liens, en anglais linker, réunit ces fichiers objets, les bibliothèques, d'extension point lib ou point a, et le script d'édition de liens, le linker script. Il produit les fichiers de sortie, d'extension point e l f, point hex ou point c o f.

Ces fichiers sont ensuite chargés dans le microcontrôleur par un programmateur ou par un débogueur.

## Le microprogrammé : atouts et limites

Avantage : un même matériel réalise des fonctions différentes. Il suffit de changer le programme.

Inconvénient : le déroulement est séquentiel. Il faut décomposer une fonction pour pouvoir la programmer, et les temps d'exécution sont importants, contrairement à un FPGA.

La puissance du logiciel d'un microprocesseur dépend de deux choses : son jeu d'instructions, en anglais instruction set, et ses modes d'adressage.

## Le jeu d’instructions d’un µP || Le jeu d’instructions d’un microprocesseur

Définition : le jeu d'instructions est l'ensemble des instructions que le microprocesseur sait exécuter. Chaque constructeur le publie en assembleur, avec un mnémonique pour un code opératoire.

Le problème est qu'il n'existe aucune normalisation : il y a autant d'assembleurs que de microprocesseurs. Par exemple, pour charger la valeur sept deux hexa dans l'accumulateur, on écrit sur le Z quatre-vingts de Zilog : L D A, sept deux h. Sur le 68 H C 11 de Motorola : L D A A, dièse dollar sept deux. Sur le 8051 de Philips : MOV A, dièse sept deux h. Et sur le PIC 16 F 84 de Microchip : MOV L W, zéro x sept deux. Quatre écritures différentes pour la même opération.

## Format d’une instruction en assembleur

Une ligne d'assembleur comporte quatre champs : l'étiquette, le code opératoire, les opérandes et les commentaires. Le cours en donne deux lignes d'exemple : la première définit le symbole SIZE comme valant deux zéro zéro hexa, la seconde, étiquetée LOOP, charge cette valeur dans le registre R zéro, chaque ligne se terminant par un commentaire après un point-virgule.

Le champ LABEL est une étiquette symbolique. Le champ OPCODE est le code opératoire, sous forme de mnémonique. Le champ OPERANDES désigne un registre, une valeur ou une adresse.

En langage machine, l'instruction est codée par un code opératoire, en anglais opcode, de n bits, suivi de la spécification des opérandes ; l'ensemble occupe x octets.

Un exemple sur le Z quatre-vingts : lire la table des instructions. Cette table donne, pour chaque instruction, son code hexadécimal, son nombre de cycles, et son effet sur le registre d'indicateurs. Le code opératoire est parfois suivi d'opérandes : n désigne un octet de donnée, et n n, m m une valeur de 16 bits.

Quelques lignes de la table. Charger un octet n dans B, L D B virgule n, se code zéro six suivi de l'octet, en 2 cycles. Charger une valeur de 16 bits dans la paire D E se code un un suivi des deux octets de la valeur, en 3 cycles. Copier B dans C, L D C virgule B, se code quatre huit, en 1 cycle. Le OU logique entre A et C, OR C, se code B un, en 1 cycle. Empiler la paire B C, PUSH B C, se code C cinq, en 3 cycles. Et le retour de sous-programme, RET, se code C neuf, en 3 cycles.

Ainsi, OR C tient sur un seul octet, le code opératoire ; L D B virgule n sur deux, le code opératoire et l'opérande ; et le chargement de D E sur trois.

## Les familles d’instructions du Z80 || Les familles d’instructions du Z quatre-vingts

Les instructions du Z quatre-vingts se rangent en sept familles.

Le mouvement de données, par exemple L D A B, qui charge B dans A, ou L D A, parenthèse H L, qui charge dans A le contenu de la case pointée par H L.

L'arithmétique binaire, par exemple ADD A B, qui ajoute B à A, ou SUB 5, qui retire 5 de A.

La logique, par exemple AND zéro F hexa, ou OR B.

Le décalage et la rotation, par exemple R R A, une rotation à droite de A.

La manipulation de bit, par exemple BIT 7 A, qui teste le bit 7 de A.

Le branchement, par exemple JP deux zéro deux cinq hexa, un saut, ou CALL trois mille hexa, un appel de sous-programme.

Et le contrôle de programme, par exemple HALT, qui arrête le processeur jusqu'à une interruption.

## Fiche récapitulative

À retenir.

Les niveaux de langage : le langage machine, binaire et propre au microprocesseur ; puis l'assembleur, fait de mnémoniques, propre lui aussi au microprocesseur ; puis le haut niveau, portable mais plus lent.

La compilation : les fichiers C passent par le compilateur et donnent des fichiers objets ; les fichiers assembleur passent par l'assembleur et donnent aussi des fichiers objets ; l'éditeur de liens, avec les bibliothèques et le script, produit le fichier de sortie, point e l f ou point hex.

Le microprogrammé : un même matériel pour des fonctions différentes, mais un fonctionnement séquentiel, plus lent qu'un FPGA.

La puissance du logiciel dépend du jeu d'instructions et des modes d'adressage, sans aucune normalisation entre microprocesseurs.

Une instruction s'écrit étiquette, code opératoire, opérandes, puis commentaires ; elle est codée en un code opératoire suivi des opérandes.
