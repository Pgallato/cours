---
source: d41ae6443a418ad2fd055fef9235b2907055d07c
---

## Le sous-programme

Définition : un sous-programme, ou fonction, est un bloc d'instructions auquel le développeur a donné un nom. Il se termine par une instruction spéciale appelée RETOUR, RET en assembleur, et il est repéré par son adresse, c'est-à-dire celle de sa première instruction.

La figure de cette partie montre le principe. Le programme principal s'exécute de haut en bas, suivi par le compteur programme. À l'instruction CALL, l'exécution part vers la fonction, qui s'exécute jusqu'à RET ; l'exécution revient alors dans le programme principal, juste après l'appel, et continue.

L'utilisation de sous-programmes présente plusieurs intérêts. Elle sépare une fonction du programme principal. Elle permet de rappeler cette fonction si besoin. Elle fait économiser de la mémoire. Et elle améliore la lisibilité du code.

## Exemple : CALL

Prenons un programme rangé en mémoire à partir de l'adresse zéro cent hexa. Sa première instruction est CALL un deux quatre A hexa, qui appelle le sous-programme situé à cette adresse. Elle occupe trois octets : le code opératoire C D hexa, en zéro cent, puis l'adresse du sous-programme, octet de poids faible en premier : quatre A en zéro cent un, et un deux en zéro cent deux.

Une fois les trois octets lus, le PC pointe sur zéro cent trois hexa : c'est l'adresse de retour du sous-programme, qu'il faut stocker dans la pile.

Par défaut, le pointeur de pile S P vaut F F F F hexa. Après l'appel, la pile contient l'adresse de retour, le S P vaut F F F D hexa, et le PC vaut un deux quatre A hexa. Dans la pile, la case F F F D contient zéro trois, c'est là que pointe le S P, et la case F F F E contient zéro un. Les cases F F F C et F F F F restent vides.

En assembleur, on n'écrit en général pas l'adresse du sous-programme, mais son nom, sous forme d'étiquette : on écrit CALL suivi du nom du sous-programme, et plus loin, on place cette étiquette devant la première instruction du sous-programme, qui se termine par RET.

## Les microcodes de CALL et de RET

CALL, de code C D hexa, se déroule en cinq microcodes. Un : aller chercher l'octet suivant. Deux : aller chercher l'octet suivant. Trois : sauvegarder dans la pile l'octet de poids fort du PC. Quatre : sauvegarder dans la pile l'octet de poids faible du PC. Cinq : forcer le PC à l'adresse voulue.

RET, de code C neuf hexa, se déroule en trois microcodes. Un : lire la pile et stocker la valeur dans l'octet de poids faible du PC. Deux : lire la pile et stocker la valeur dans l'octet de poids fort du PC. Trois : passer à l'instruction suivante.

À retenir : CALL un deux quatre A hexa équivaut à PUSH PC suivi de JP un deux quatre A hexa ; et RET équivaut à POP PC.

L'octet de poids fort du PC est empilé en premier, à l'adresse la plus haute. C'est pourquoi, dans l'exemple précédent, on trouve zéro un en F F F E et zéro trois en F F F D. RET relit les octets dans l'ordre inverse.

## Un programme complet

Le listing d'assemblage de cette partie montre un programme principal, appelé p p, qui charge 5 dans A et 3 dans B, puis appelle le sous-programme nommé Fonction. Ce sous-programme ajoute B à A, avec ADD A B, puis revient par RET. Au retour, le programme principal lit la case mémoire d'adresse zéro dans A, puis boucle sur lui-même. Dans le listing, le programme principal occupe les adresses zéro à neuf, la boucle est à l'adresse zéro A, et le sous-programme commence en zéro D hexa.

La dernière instruction du programme principal est JP dollar : elle saute à sa propre adresse. Le programme boucle donc sur lui-même, ce qui équivaut en C à while un, suivi d'un point-virgule. Il n'en sort probablement que grâce à une interruption.

Pendant l'appel de Fonction, l'adresse de retour, zéro zéro zéro sept hexa, est empilée : dans la mémoire, la case F F F D contient zéro sept, et la case F F F E contient zéro zéro.

## Fiche récapitulative

À retenir.

Un sous-programme est un bloc nommé, repéré par l'adresse de sa première instruction, et terminé par RET.

CALL n n se code C D suivi de l'adresse, poids faible d'abord. Il empile l'adresse de retour, octet de poids fort puis octet de poids faible, et charge n n dans le PC : CALL, c'est PUSH PC plus JP n n.

RET se code C neuf. Il dépile l'octet de poids faible puis l'octet de poids fort du PC : RET, c'est POP PC.

La pile : le S P vaut F F F F hexa par défaut ; un appel retire 2 au S P, un retour lui ajoute 2.

Enfin, JP dollar est un saut sur soi-même : une boucle infinie, l'équivalent de while un en C.
