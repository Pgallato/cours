---
source: c505f3a49e0a47deaf24784174979e4cf819f4f9
---

## Généralités

Définition : un microprocesseur est un circuit intégré programmable qui exécute les fonctions d'unité centrale d'un ordinateur.

Il a trois fonctions. Premièrement, appeler une instruction, qu'il lit en mémoire. Deuxièmement, décoder cette instruction, c'est-à-dire la traduire en commandes internes. Troisièmement, exécuter cette instruction.

Un microprocesseur intègre sur une même puce de silicium une fonction de calcul, une fonction de contrôle et un jeu de registres. Il est le cœur d'un système qui exécute des ordres élémentaires, les instructions, de façon séquentielle. C'est la différence avec un FPGA, qui exécute des ordres câblés, et permet donc à plusieurs sous-systèmes de fonctionner en parallèle. Les ordres sont stockés par le développeur dans une mémoire : la mémoire programme.

Il existe deux types de structures, Von Neumann et Harvard, qu'on verra plus loin dans le chapitre.

## Schéma fonctionnel

Le microprocesseur est cadencé par une horloge. Son unité de commande envoie des microcommandes aux autres blocs : le registre d'instruction, le registre d'état, l'ALU, les registres de donnée, le PC et les registres d'adresse. Ces blocs échangent leurs informations par un bus interne, et communiquent avec l'extérieur par le bus de commande, le bus de données et le bus d'adresses.

La figure de cette partie montre ce schéma fonctionnel, relié à une mémoire programme, la ROM, et à une mémoire de données, la RAM. À l'intérieur du microprocesseur, l'accumulateur et le registre d'états entourent l'unité arithmétique et logique, et le registre de données relie celle-ci au bus de données. Le PC et le registre d'adresse alimentent le bus d'adresses. Le registre d'instruction et le décodeur d'instruction pilotent le bloc logique de commande, qui envoie le bus de commande vers les mémoires. La ROM et la RAM sont reliées au bus d'adresses et au bus de données.

## 1.1 Unité de traitement

L'unité de traitement exécute les instructions. Elle regroupe l'ALU, l'accumulateur et le registre d'état.

### L’ALU : unité arithmétique et logique

L'ALU, ou UAL en français, est destinée à effectuer des opérations arithmétiques, comme l'addition, la soustraction, l'incrémentation et la décrémentation, et des opérations logiques : ET, OU inclusif, OU exclusif, comparaison, décalage. Elle reçoit des ordres de l'unité de commande, qui lui indique quelles opérations effectuer et dans quel ordre.

### L’accumulateur, noté Acc ou W

Définition : l'accumulateur est le registre de travail du microprocesseur. Les opérations arithmétiques l'utilisent pour stocker l'une des deux opérandes, puis le résultat.

Il est extrêmement important et utilisé : la plupart des instructions passent par lui, au point qu'on peut le comparer à un véritable hall de gare. Il est aussi facile à utiliser du point de vue du logiciel.

### Le registre d’état

Définition : chacun des bits du registre d'état dépend du résultat de la dernière opération réalisée par l'ALU : retenue, débordement, parité, zéro, et ainsi de suite.

Quatre indicateurs, en anglais flags, se retrouvent sur la plupart des processeurs. S, ou N, pour Sign : le résultat est négatif. Z, pour Zero : le résultat est nul. C, pour Carry : c'est le bit supplémentaire des opérations arithmétiques, qu'on appelle emprunt, ou borrow, pour les soustractions. Et O, ou V, pour Overflow : le résultat est trop grand.

## Remarque : le registre d’état du Z80 || Remarque : le registre d’état du Z quatre-vingts

Sur le Z quatre-vingts, le registre d'état F comporte huit bits. Du bit 7 au bit 0, on trouve : S F, Z F, Y F, H F, X F, P F, N F et C F.

S F est mis à 1 si la valeur, lue en complément à 2, est négative : c'est simplement une copie du bit de poids fort.

Z F est mis à 1 si le résultat est nul.

Y F est une copie du bit 5 du résultat.

H F est la demi-retenue, half-carry, d'une addition ou d'une soustraction, du bit 3 vers le bit 4. Elle sert à la correction en BCD par l'instruction D A A.

X F est une copie du bit 3 du résultat.

P F peut indiquer soit la parité du résultat, soit le dépassement signé en complément à 2, noté alors V F, mis à 1 si la valeur ne tient pas dans le registre.

N F indique si la dernière opération était une addition, il vaut alors 0, ou une soustraction, il vaut alors 1. Cette information sert aussi à D A A.

C F est la retenue, ou carry.

Ces indicateurs servent de conditions de branchement. Il y en a huit, qui vont par paires. C signifie retenue, et N C, pas de retenue, no carry. Z signifie zéro, et N Z, non nul, not zero. P signifie positif, plus, et M, négatif, minus. Enfin, P E signifie parité paire, parity even, et P O, parité impaire, parity odd.

## 1.2 Unité de commande : séquencement du déroulement des instructions

L'unité de commande organise le déroulement des instructions. Elle comprend trois éléments.

Le PC, pour Program Counter, ou compteur ordinal, contient l'adresse de la prochaine instruction à aller chercher en mémoire.

Le registre d'instruction et le décodeur d'instruction : le code binaire d'une instruction est chargé dans le registre, puis décodé, pour savoir quelles actions internes il faut lancer.

La logique de commande assure un fonctionnement cohérent des éléments précédents : elle organise l'exécution des instructions au rythme de l'horloge.

## Les registres classiques

On retrouve dans la plupart des microprocesseurs les registres suivants.

L'accumulateur : sur les processeurs à accumulateur, c'est le registre des résultats intermédiaires des opérations arithmétiques.

Le compteur programme, ou PC : il contient l'adresse de la prochaine instruction à aller chercher en mémoire. Il est incrémenté après la lecture de chaque instruction, et modifié par les instructions de saut, jump, ou d'appel de sous-programme, call.

Le pointeur de pile, ou S P : il contient l'emplacement libre suivant de la pile. La pile est une zone de mémoire RAM gérée en LIFO, pour Last In, First Out, dernier entré, premier sorti. L'adresse de retour y est empilée lors de l'appel d'un sous-programme, puis dépilée à la fin de celui-ci.

Les registres à usage général : ce sont des registres de travail à accès rapide pour les valeurs de l'application. Leur durée de vie est courte : il faut y faire attention lors des appels de sous-programmes.

## Le séquencement

Le microprocesseur va chercher ses instructions en mémoire et les traite en trois étapes successives, confiées à trois unités. L'unité de recherche va chercher une instruction en mémoire et récupère un code instruction. L'unité de décodage fait correspondre à ce code une suite de petites micro-instructions internes. Et l'unité d'exécution exécute ces micro-instructions.

### Les échanges possibles

L'unité de commande reçoit les instructions depuis la mémoire, et envoie des ordres à l'unité de traitement. Celle-ci échange des données dans les deux sens avec la mémoire, et avec l'interface d'entrées-sorties, elle-même reliée à l'extérieur.

## L’architecture Von Neumann

Définition : dans l'architecture Von Neumann, une même zone mémoire contient à la fois le programme et les données. Un seul bus interne fait transiter les instructions ou les données.

Cette architecture porte le nom du mathématicien américain d'origine hongroise John von Neumann, qui a vécu de 1903 à 1957. C'est celle du Z quatre-vingts, du 68 H C 11 et de la famille 68 mille. Les opérations s'y effectuent nécessairement en un certain nombre de cycles machine. On retrouve en permanence le même cycle : recherche d'une instruction, décodage, exécution, puis recherche de l'instruction suivante, et ainsi de suite. On remarque ici la notion de traitement séquentiel.

## L’architecture Harvard

Définition : dans l'architecture Harvard, les données et les instructions, c'est-à-dire le code machine, sont séparées dans deux espaces mémoire distincts, chacun avec son propre bus.

On la trouve sur le 80 C 51 X A, les DSP et les PIC. Disposer de deux bus internes séparés, un pour les instructions et un pour les données, permet d'aller chercher une deuxième instruction pendant le décodage de la première. Le gain de temps est important : on exécute souvent une instruction par cycle machine. On parle alors de structure pipeline.

La figure de cette partie compare les deux architectures sur six cycles. En Von Neumann, les phases recherche, décodage et exécution s'enchaînent : l'instruction un occupe les trois premiers cycles, l'instruction deux les trois suivants. En Harvard, les instructions se chevauchent : chacune commence un cycle après la précédente, si bien qu'on traite quatre instructions dans le même temps, au lieu de deux.

En résumé, l'architecture Von Neumann n'a qu'un bus pour le programme et les données, alors que l'architecture Harvard dispose d'un bus par mémoire, ce qui permet aux instructions de se chevaucher.

## Exemples d’architecture Harvard : les PIC

Les schémas internes des microcontrôleurs Microchip PIC 16 F 83 et 84, et PIC 10 F 200, redessinés de façon simplifiée dans cette partie, illustrent l'architecture Harvard : la mémoire programme, en Flash, et la mémoire de données, la RAM, aussi appelée file registers, ont chacune leur bus, de largeurs différentes.

Sur le PIC 16 F 84, le bus programme a une largeur de 14 bits, avec une mémoire programme de 1 K mots de 14 bits, alors que le bus de données fait 8 bits. On y trouve aussi un compteur programme de 13 bits, une pile matérielle à 8 niveaux, une EEPROM de données de 64 octets, le registre de travail W à la sortie de l'ALU, le registre STATUS, et le registre F S R d'adressage indirect.

Sur le PIC 10 F 200, le bus programme fait 12 bits, avec une Flash de 256 ou 512 mots de 12 bits, pour un bus de données de 8 bits et une RAM de 16 ou 24 octets. La pile n'a que deux niveaux. Ce microcontrôleur n'a que 6 broches.

Les deux figures de cette partie montrent ces schémas-blocs : dans chaque cas, la mémoire programme alimente le registre d'instruction par un bus programme à part, de 14 bits pour le premier et de 12 bits pour le second, tandis que la RAM, les registres, les ports et l'ALU avec le registre W sont reliés par un bus de données de 8 bits séparé.

## Fiche récapitulative

À retenir.

Les fonctions du microprocesseur : appeler, c'est-à-dire lire, une instruction en mémoire, la décoder, et l'exécuter, de façon séquentielle.

Les registres : l'accumulateur, registre de travail ; le PC, qui contient l'adresse de l'instruction, et qui est incrémenté ou modifié par JUMP et CALL ; le S P, qui désigne le sommet de la pile LIFO en RAM ; le registre d'état ; et les registres généraux.

Les flags : S ou N pour le signe, Z pour zéro, C pour la retenue ou l'emprunt, O ou V pour le débordement. Sur le Z quatre-vingts, du bit 7 au bit 0 : S F, Z F, Y F, H F, X F, P F, N F, C F.

Le séquencement : recherche, puis décodage en micro-instructions, puis exécution.

Von Neumann : une mémoire et un bus pour le programme et les données, d'où un traitement séquentiel. C'est le cas du Z quatre-vingts et du 68 H C 11.

Harvard : des mémoires et des bus séparés, d'où le pipeline, avec souvent une instruction par cycle. C'est le cas des PIC et des DSP.
