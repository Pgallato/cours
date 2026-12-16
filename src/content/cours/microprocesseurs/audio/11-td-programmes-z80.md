---
source: fcb9fad9162720049115b1bf076ce7b66b067698
---

Les exercices de ce TD se font à l'aide de la table des opcodes du Z quatre-vingts. On peut saisir et simuler les programmes avec le logiciel Z80 Simulator IDE, disponible sur le site oshonsoft point com et sur Moodle.

## Rappel : les indicateurs du Z80 || Rappel : les indicateurs du Z quatre-vingts

Les registres d'indicateurs F et F prime renseignent l'utilisateur sur l'état du CPU à tout moment. Du bit 7 au bit 0, on trouve : S, le signe ; Z, le zéro ; un bit X non utilisé ; H, la demi-retenue, half carry ; un second bit X non utilisé ; P barre V, parité ou dépassement, parity ou overflow ; N, addition ou soustraction, add ou subtract ; et C, la retenue, carry.

Définition : l'indicateur Z, zéro. Il est mis à 1 si le résultat produit par certaines instructions vaut 0, et remis à 0 sinon. Pour les opérations arithmétiques et logiques sur 8 bits, Z passe à 1 si l'octet résultat dans l'accumulateur vaut 0 ; s'il ne vaut pas 0, Z passe à 0.

Les conditions de branchement, utilisées par les sauts conditionnels JP c c, s'appuient sur ces indicateurs. C et N C : retenue ou pas de retenue. Z et N Z : zéro ou non nul. P et M : positif ou négatif, plus ou minus. P E et P O : parité paire ou impaire, parity even ou parity odd.

## Exercice 1

Exercice de niveau moyen : A et B ont la même valeur. La mémoire programme d'un Z quatre-vingts contient, à partir de l'adresse zéro, les octets trois E, F F, zéro six, cinq cinq, A huit, trois deux, sept deux, un neuf, C D, F zéro, zéro zéro, zéro cinq, C trois, zéro C, zéro zéro. À l'adresse F zéro hexa, on trouve un sept, puis C neuf. Toutes les autres cases valent zéro. Il faut retrouver le programme assembleur initial, et montrer qu'une fois exécuté, les registres A et B ont la même valeur. Mettez sur pause pour chercher.

La méthode : on désassemble octet par octet avec la table, en repérant pour chaque code opératoire le nombre d'opérandes qui suivent. Puis on suit l'exécution, y compris le passage dans le sous-programme, en notant à chaque fois le contenu de A, de B et de la retenue.

Correction. Le programme charge F F hexa dans A et cinq cinq hexa dans B. Il fait ensuite un OU exclusif de A avec B : A devient A A hexa, et la retenue est remise à 0. Il range A dans la case un neuf sept deux hexa, puis appelle le sous-programme en F zéro hexa. Ce sous-programme fait une rotation de A vers la gauche à travers la retenue, R L A : un zéro un zéro un zéro un zéro devient zéro un zéro un zéro un zéro zéro, soit cinq quatre hexa, et la retenue passe à 1. Puis il revient. Le programme principal décrémente alors B, qui passe de cinq cinq à cinq quatre hexa, et termine sur une boucle infinie. À la fin, A et B valent tous les deux cinq quatre hexa.

## Exercice 2

Exercice de niveau moyen : valeur finale de l'accumulateur. La mémoire programme contient, à partir de l'adresse zéro, les octets trois E, deux A, zéro six, zéro F, C D, quatre zéro, zéro zéro, un F, trois C, C trois, zéro neuf, zéro zéro. À l'adresse quatre zéro hexa, on trouve A zéro, puis C neuf. Toutes les autres cases valent zéro. Il faut retrouver le programme assembleur initial et donner la valeur de l'accumulateur à la fin du programme. Mettez sur pause pour chercher.

La méthode est la même : désassembler, puis suivre A et la retenue pas à pas.

Correction. Le programme charge deux A hexa dans A et zéro F hexa dans B, puis appelle le sous-programme en quatre zéro hexa. Celui-ci fait un ET entre A et B : deux A ET zéro F donne zéro A hexa, et la retenue est remise à 0. Au retour, une rotation de A vers la droite à travers la retenue, R R A, transforme zéro A en zéro cinq hexa, la retenue restant à 0. Puis INC A ajoute 1, et le programme termine sur une boucle infinie. À la fin, A vaut zéro six hexa.

## Exercice 3

Exercice de niveau moyen : dernière case mémoire écrite. Il faut analyser un programme pour trouver l'adresse et le contenu de la dernière case de RAM accédée à la fin de l'exécution ; on peut ensuite le simuler avec Z80 Simulator IDE.

Voici ce que fait le programme. Il charge deux zéro zéro neuf hexa dans H L, zéro dans B, et quatre neuf hexa dans C. Puis une boucle écrit C dans la case pointée par H L, incrémente H L et B, décrémente C, charge 16 dans A, compare A à B, et recommence tant qu'ils sont différents. Enfin, le programme boucle sur lui-même. Mettez sur pause pour chercher.

La méthode : repérer le rôle de chaque registre, puis compter les tours. H L pointe sur la case à écrire, C est la valeur écrite, et B compte les tours. À chaque tour, la case pointée par H L reçoit C, en adressage indirect, puis H L et B augmentent de 1, et C diminue de 1. L'instruction de comparaison compare A, qui vaut 16, à B : la boucle continue tant que B est différent de 16.

Correction. Au premier tour, on écrit quatre neuf hexa en deux zéro zéro neuf ; au deuxième, quatre huit en deux zéro zéro A, et ainsi de suite. Piège : le nombre 16, écrit sans suffixe h, est en décimal ; il vaut un zéro hexa. La boucle fait donc 16 tours. Au seizième tour, on écrit en deux zéro zéro neuf plus quinze, soit deux zéro un huit hexa, la valeur quatre neuf moins quinze, soit trois A hexa. La dernière case accédée est donc deux zéro un huit hexa, et elle contient trois A hexa.

## Exercice 4

Exercice de niveau moyen : parcours d'un tableau avec H L. Le programme charge F un hexa dans H L, zéro dans B, et 3 dans A. Puis une boucle, étiquetée « ici », charge dans C le contenu de la case pointée par H L, incrémente H L, décrémente A, compare A à B, et recommence tant que le résultat n'est pas nul. Enfin, le programme copie C dans A. En mémoire, ce programme est assemblé à partir de l'adresse zéro ; et à partir de F zéro hexa, on trouve les données un cinq, six A, quatre cinq, F D et A B.

Trois questions. Un : donner le code opératoire de DEC A. Deux : quelle est la valeur du label « ici » ? Trois : donner la succession des valeurs de A. Mettez sur pause pour chercher.

La méthode : désassembler le programme en mémoire pour placer chaque instruction à son adresse, puis dérouler la boucle tour par tour, en notant la case lue, la valeur de C et celle de A.

Correction. Un : le code opératoire de DEC A est trois D hexa. Deux : le label « ici » vaut zéro zéro zéro sept hexa ; c'est d'ailleurs l'adresse qu'on retrouve en opérande du saut conditionnel, rangée zéro sept, zéro zéro. Trois : au premier tour, on lit la case F un, C vaut six A, A passe à 2, et on reboucle. Au deuxième tour, on lit F deux, C vaut quatre cinq, A passe à 1, et on reboucle. Au troisième tour, on lit F trois, C vaut F D, A passe à 0 : la comparaison met Z à 1, et on sort. A prend donc successivement les valeurs 3, 2, 1, 0, puis F D hexa avec la copie finale de C dans A.

## Exercice 5

Exercice de niveau moyen : parcours à l'envers. Le programme ressemble au précédent, mais H L part de zéro zéro huit deux hexa et descend : la boucle charge C avec la case pointée par H L, décrémente H L, décrémente A, compare A à B, et recommence tant que ce n'est pas nul. Puis le programme copie C dans A et boucle sur lui-même. En mémoire, à partir de huit zéro hexa, on trouve les données deux A, trois cinq, trois F et B quatre.

Deux questions. Un : donner le code opératoire de L D A 3. Deux : donner la succession des valeurs de A. Mettez sur pause pour chercher.

Correction. Un : L D A 3 s'écrit trois E, zéro trois, à l'adresse cinq : le code opératoire trois E, suivi de l'opérande zéro trois. Deux : cette fois, H L descend, avec DEC H L, de code deux B. Au premier tour, on lit huit deux, C vaut trois F, A passe à 2. Au deuxième tour, on lit huit un, C vaut trois cinq, A passe à 1. Au troisième tour, on lit huit zéro, C vaut deux A, A passe à 0, et on sort de la boucle. A prend donc successivement les valeurs 3, 2, 1, 0, puis deux A hexa avec la copie de C ; le programme s'arrête ensuite sur sa boucle infinie, à l'adresse zéro F.

## Exercice 6

Exercice de niveau difficile : copier un tableau. Donner un programme assembleur Z quatre-vingts qui recopie les 5 cases d'un tableau TAB 1 dans les 5 cases d'un tableau TAB 2. Mettez sur pause pour chercher.

La méthode : il faut deux pointeurs et un compteur. Une solution possible : H L pointe dans TAB 1, la source, D E pointe dans TAB 2, la destination, et B compte les cases, en partant de 5. La boucle lit dans A la case pointée par H L, l'écrit dans la case pointée par D E, incrémente les deux pointeurs, décrémente B, et recommence tant que B n'est pas nul. Le programme finit sur une boucle infinie.

Le Z quatre-vingts possède aussi une instruction de copie de bloc : après avoir chargé TAB 1 dans H L, TAB 2 dans D E et 5 dans B C, l'instruction L D I R recopie les 5 octets à elle seule.

## Fiche récapitulative

À retenir.

Pour désassembler : lire le code opératoire, en déduire la taille de l'instruction, ici de 1 à 3 octets, puis les opérandes ; les adresses de 16 bits sont rangées poids faible d'abord.

La boucle type : un compteur dans un registre, décrémenté, puis un saut conditionnel JP N Z vers le début de la boucle, ou bien une comparaison avec B suivie de JP N Z ; et un pointeur dans H L, qu'on incrémente ou qu'on décrémente.

Les indicateurs, du bit 7 au bit 0 : S, Z, X, H, X, P barre V, N, C. Z vaut 1 si le résultat est nul ; le OU exclusif et le ET remettent la retenue à 0.

Quelques opcodes utiles : L D A n, trois E ; L D B n, zéro six ; L D H L n n, deux un ; L D C parenthèse H L, quatre E ; INC H L, deux trois ; DEC H L, deux B ; DEC A, trois D ; C P B, B huit ; JP N Z, C deux ; JP, C trois ; CALL, C D ; et RET, C neuf.
