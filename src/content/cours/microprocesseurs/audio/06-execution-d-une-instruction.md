---
source: 1e4f2dc096db35667a72172276c03718b54b54b8
---

## Séquencement interne

Un microprocesseur est un système préprogrammé : il répond de façon prédéfinie aux ordres qui arrivent dans son registre d'instruction, le R I. Un ordre, ici, c'est une instruction.

Définition : une instruction est une somme d'actions élémentaires. Elle est formée d'un code opératoire, éventuellement suivi d'un ou plusieurs opérandes. Selon le processeur, sa taille va de 1 à 8 octets.

## Exemple de programme Z80 || Exemple de programme Z quatre-vingts

Voici cinq instructions du Z quatre-vingts et leur effet. ADD A B : A reçoit A plus B. L D A, trois A hexa : A reçoit la valeur trois A hexa. INC A : A reçoit A plus un. NOP : aucune opération. Et JP deux zéro deux cinq hexa : le PC reçoit deux zéro deux cinq hexa, c'est un saut à cette adresse.

Sur le Z quatre-vingts, une adresse de 16 bits est rangée octet de poids faible en premier. Ainsi, JP deux zéro deux cinq hexa s'écrit en mémoire C trois, puis deux cinq, puis deux zéro.

Exercice de niveau facile : compléter les codes opératoires. À l'aide de la table des instructions du Z quatre-vingts, donner le code opératoire et les opérandes de chacune de ces cinq instructions. Mettez sur pause pour chercher.

La méthode : on cherche chaque mnémonique dans la table, on note son code, puis on ajoute les opérandes éventuels, en se souvenant qu'une adresse s'écrit poids faible d'abord.

Correction. ADD A B se code huit zéro, sans opérande. L D A, trois A hexa se code trois E, suivi de l'opérande trois A. INC A se code trois C, sans opérande. NOP se code zéro zéro. Et JP deux zéro deux cinq hexa se code C trois, suivi des opérandes deux cinq puis deux zéro. Le code huit zéro de ADD A B est celui qu'on retrouve plus loin, dans la partie sur le déroulement interne d'une instruction ; celui du saut vient de la remarque sur l'ordre des octets.

## Exemple d’ordre : additionner A et B

L'instruction ADD A B additionne A et B et met le résultat dans A. Cette seule instruction correspond à quatre actions élémentaires : envoyer A dans l'ALU, envoyer B dans l'ALU, lancer l'opération d'addition, puis mettre le résultat dans A.

## Les trois phases d’une instruction

Phase un : la recherche, en anglais opcode fetch. Le microprocesseur va chercher le code de l'instruction dans la mémoire programme, qui est externe, puis il charge ce code dans son registre d'instruction.

Phase deux : le décodage, decode. L'unité de contrôle décode le code contenu dans le registre d'instruction, puis elle repère dans sa table interne les microcodes de l'instruction.

Phase trois : l'exécution, execute. Le microprocesseur exécute les microcodes correspondants : il envoie des ordres à l'ALU, aux registres et à la mémoire.

Le microprocesseur enchaîne les trois phases, instruction après instruction : recherche, décodage et exécution de l'instruction n, puis recherche, décodage et exécution de l'instruction n plus un, et ainsi de suite.

## Déroulement interne d’une instruction

Chaque instruction a sa propre suite de microcodes, rangée dans une table interne qu'utilise l'unité de contrôle. Le déroulement se fait en trois temps.

D'abord, le registre d'instruction contient le code opératoire. Pour ADD A B, il contient huit zéro hexa.

Ensuite, l'unité de contrôle décode le registre d'instruction, et pointe sur le premier microcode de l'instruction dans la table des microcodes. Cette table contient, à la suite, les microcodes de DEC A, ceux de ADD A B, et ainsi de suite.

Enfin, l'unité de contrôle pilote l'exécution séquentielle des microcodes, en envoyant les ordres aux sous-systèmes, comme l'ALU.

## Détail de la phase 1 : l’opcode fetch

La phase de recherche se décompose en cinq étapes. Un : le contenu du PC est envoyé sur le bus d'adresses. Deux : l'unité de contrôle envoie le signal de lecture mémoire, R D. Trois : l'octet rangé à l'adresse égale au PC est placé sur le bus de données. Quatre : le registre d'instruction récupère cet octet, c'est le code opératoire. Cinq : le séquencement interne peut alors débuter.

Cette phase s'appelle l'opcode fetch. La figure de cette partie la résume : le PC envoie l'adresse vers la mémoire programme, l'unité de contrôle envoie le signal de lecture, la mémoire renvoie la donnée vers le registre d'instruction, qui contient alors le code opératoire.

## Séquencement : le compteur programme (PC)

Une instruction occupe 8, 16 ou 24 bits : l'unité de commande lit en mémoire les octets suivants si besoin. C'est elle qui pilote tout ce séquencement.

Dans le cas général, le déroulement est séquentiel : le PC reçoit PC plus un. Il pointe alors sur le mot suivant de la mémoire programme. Par exemple, sur le Z quatre-vingts, à l'adresse deux mille hexa, l'instruction L D A B donne ensuite un PC égal à deux zéro zéro un hexa ; à cette adresse, INC A donne un PC égal à deux zéro zéro deux hexa.

L'exception, ce sont les instructions comme JUMP ou CALL : le PC reçoit l'adresse cible. Par exemple, à l'adresse deux zéro zéro deux hexa, JP deux zéro deux cinq hexa donne un PC égal à deux zéro deux cinq hexa, au lieu de deux zéro zéro cinq hexa, qui aurait été PC plus trois.

Une animation permet de suivre un programme Z quatre-vingts pas à pas : on y voit la recherche, le décodage et l'exécution de chaque instruction, avec l'évolution du PC, du registre d'instruction, des registres A et B, des bus et de la mémoire.

## Exercice : retrouver le programme

Exercice de niveau moyen : décoder un binaire Z quatre-vingts. On lit en mémoire, à partir de l'adresse zéro, les huit octets suivants : quatre sept, quatre huit, trois E, un cinq, quatre F, C trois, cinq zéro, un zéro. Pour chaque adresse, il faut retrouver la fonction de l'octet, code opératoire ou opérande, et l'instruction assembleur correspondante, à l'aide de la table des opcodes du Z quatre-vingts. Dans cette table, n désigne un octet de donnée et n n une adresse de 16 bits, rangée octet de poids faible en premier. Mettez sur pause pour chercher.

La méthode : on lit le premier octet, qui est forcément un code opératoire. On le cherche dans la table, qui dit si l'instruction attend des opérandes et combien. On saute ces opérandes, et l'octet suivant est le prochain code opératoire. On recommence jusqu'au bout.

Correction. Quatre sept, c'est L D B A, qui copie A dans B. Quatre huit, c'est L D C B, qui copie B dans C. Trois E est le code de L D A n : l'octet suivant, un cinq, est son opérande, donc l'instruction charge un cinq hexa dans A. Quatre F, c'est L D C A, qui copie A dans C. Enfin, C trois est le code de JP n n : les deux octets suivants sont l'adresse, cinq zéro pour le poids faible et un zéro pour le poids fort, soit un saut à l'adresse un zéro cinq zéro hexa.

Le programme copie donc A dans B, puis B dans C, charge un cinq hexa dans A, copie A dans C, et saute à l'adresse un zéro cinq zéro hexa.

## L’endianness

Définition : l'endianness est l'ordre des octets en mémoire d'une valeur qui en occupe plusieurs. En big-endian, l'octet de poids fort est rangé en premier. En little-endian, l'octet de poids faible est rangé en premier. En bi-endian, l'ordre est configurable.

Un exemple : la valeur A un B deux C trois D quatre hexa, sur quatre octets. En big-endian, on range dans l'ordre A un, B deux, C trois, D quatre. En little-endian, on range l'inverse : D quatre, C trois, B deux, A un.

Côté microprocesseurs, sont little-endian l'Intel x 86 et le Zilog Z quatre-vingts ; sont big-endian le Motorola 68 mille et l'Atmel AVR 32 ; sont bi-endian l'ARM et le MIPS. Côté systèmes d'exploitation, sont little-endian Android, iOS, et Windows sur x 86 et MIPS ; sont big-endian Mac OS sur PowerPC et Linux sur MIPS.

## Exercice : expliquer un programme

Exercice de niveau difficile : trouver et expliquer le programme. Le contenu de la mémoire, vu dans l'éditeur mémoire du simulateur, est le suivant à partir de l'adresse zéro : sept neuf, E E, F F, F six, un zéro, quatre F, E six, huit zéro, C deux, deux sept, deux zéro, puis des zéros. Trouver et expliquer le programme correspondant. Mettez sur pause pour chercher.

La méthode est la même que pour l'exercice précédent : on décode octet par octet avec la table, en repérant les opérandes, puis on cherche ce que fait l'ensemble.

Correction. Sept neuf, c'est L D A C : A reçoit C. E E suivi de F F, c'est un OU exclusif de A avec F F hexa : A reçoit son complément. F six suivi de un zéro, c'est un OU de A avec un zéro hexa : on met le bit 4 à 1. Quatre F, c'est L D C A : C reçoit A. E six suivi de huit zéro, c'est un ET de A avec huit zéro hexa : on teste le bit 7. Puis C deux, deux sept, deux zéro, c'est un saut conditionnel, JP N Z à l'adresse deux zéro deux sept hexa : on saute si le bit 7 vaut 1. Enfin, le zéro zéro qui suit est un NOP.

En résumé, le programme complémente le contenu de C, force son bit 4 à 1, range le résultat dans C, puis saute en deux zéro deux sept hexa si le bit 7 du résultat vaut 1.

## Fiche récapitulative

À retenir.

Une instruction, c'est un code opératoire, suivi éventuellement d'opérandes, sur 1 à 8 octets ; elle correspond à plusieurs actions élémentaires, les microcodes.

Les trois phases : la recherche, ou opcode fetch, puis le décodage en microcodes, puis l'exécution.

L'opcode fetch : le PC part sur le bus d'adresses, le signal de lecture est envoyé, et l'octet lu arrive par le bus de données dans le registre d'instruction.

Le PC reçoit PC plus un en général, et l'adresse cible pour les instructions JP et CALL.

L'endianness : en big-endian, le poids fort est rangé en premier, comme sur le 68 mille ; en little-endian, le poids faible est rangé en premier, comme sur le x 86 et le Z quatre-vingts ; l'ARM et le MIPS sont bi-endian.
