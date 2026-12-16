---
source: 2b52d670498c174a3195476229c8036ba0e8acf2
---

Une instruction est formée d'un code opératoire, suivi d'éventuels opérandes. Le mode d'adressage dit au microprocesseur où trouver ces opérandes.

## Modes d’adressage courants

Les modes d'adressage les plus courants sont l'adressage immédiat, l'adressage direct, l'adressage indirect et l'adressage indexé ; il en existe d'autres.

La figure de cette partie rappelle la forme d'une instruction : un code opératoire, suivi du ou des opérandes.

Pour choisir le mode d'adressage, on se demande où se trouvent le ou les opérandes. Il y a quatre possibilités : nulle part, quand l'instruction n'en a aucun ; dans un ou plusieurs registres ; en mémoire programme ; ou en mémoire de données.

## L’adressage immédiat

Définition : dans l'adressage immédiat, la valeur de la donnée est écrite dans l'instruction elle-même. Il n'y a aucune référence ni aucun accès à la mémoire de données. Ce mode est donc rapide, mais la plage de valeurs est limitée par la taille du champ réservé dans l'instruction.

Un exemple : LOAD A, dièse 5. Avant l'instruction, A contient 23 et B contient 12. L'instruction charge la valeur 5, écrite dans l'instruction, dans le registre A. Que contiennent A et B après ? Mettez sur pause pour chercher. Réponse : A contient 5, et B garde sa valeur 12. Seul le registre de destination est modifié.

### Sur le Z quatre-vingts : L D r virgule n

Sur le Z quatre-vingts, l'instruction L D r virgule n occupe 2 octets : le premier est le code opératoire, le second est la valeur, l'opérande. Ce mode d'adressage permet de charger les registres internes avec la valeur de l'opérande.

Le premier octet s'écrit en binaire zéro zéro, puis trois bits r r r qui désignent le registre, puis un un zéro. Le second octet est l'entier n sur 8 bits.

Les codes des registres sont les suivants. A : un un un. B : zéro zéro zéro. C : zéro zéro un. D : zéro un zéro. E : zéro un un. H : un zéro zéro. L : un zéro un. Autrement dit, B, C, D, E, H, L sont numérotés de zéro à cinq, et A porte le numéro sept.

Un exemple : charger A cinq hexa dans E. Le code de E, zéro un un, se place au centre du premier octet, ce qui donne un E hexa. Le second octet est la valeur A cinq. L'instruction s'écrit donc un E, A cinq, en hexadécimal.

### Sur le PIC 10 F : MOV L W

Sur le PIC 10 F, toutes les instructions tiennent sur 12 bits. L'instruction MOV L W k, pour move literal to W, charge la constante k, comprise entre 0 et 255, dans le registre de travail W ; elle n'affecte aucun bit d'état. Son code commence par les quatre bits un un zéro zéro, suivis des huit bits de k.

Un exemple : MOV L W, trois A hexa. On place trois A derrière le préfixe un un zéro zéro, et l'on obtient C trois A hexa.

## L’adressage direct

Définition : dans l'adressage direct, l'instruction contient une référence directe à l'adresse d'une valeur stockée en mémoire. L'espace d'adressage est limité par la taille du champ d'adresse.

Un exemple : L D A, parenthèse 5. Avant l'instruction, A contient 23, B contient 12, et la case d'adresse 5 de la mémoire de données contient 45. L'instruction charge dans A le contenu de la case d'adresse 5. Après, A contient donc 45, et B contient toujours 12.

### Sur le Z quatre-vingts : L D A, parenthèse n n

L'instruction L D A, parenthèse n n, occupe 3 octets : un octet de code opératoire, trois A hexa, puis une adresse sur deux octets. Elle permet de lire ou d'écrire une valeur en mémoire : le contenu de la case d'adresse n n est chargé dans l'accumulateur. Le premier octet après le code opératoire est l'octet de poids faible de l'adresse.

Un exemple : charger dans A le contenu de l'adresse huit huit trois deux hexa. Le code opératoire trois A est suivi de l'adresse rangée poids faible en premier : trois A, trois deux, huit huit.

### Sur le PIC 10 F : MOV F

L'instruction MOV F f virgule d, pour move f, tient elle aussi sur 12 bits, comme toujours sur ce microcontrôleur. Elle copie le contenu du registre f, numéroté de 0 à 31, vers la destination d. Si d vaut 0, la destination est W ; si d vaut 1, c'est le registre f lui-même, ce qui est utile pour tester un registre, puisque l'indicateur Z est mis à jour. Son code commence par zéro zéro un zéro, zéro zéro, puis le bit d, puis les cinq bits de f.

Un exemple : MOV F, un zéro hexa, virgule zéro. Avec d égal à 0 et f égal à un zéro hexa, on obtient deux un zéro hexa.

## L’adressage indirect par registre

Définition : dans l'adressage indirect par registre, l'adresse est contenue dans des registres ; elle pointe vers une valeur stockée en mémoire. L'espace d'adressage est grand.

Un exemple : LOAD A, parenthèse H L. Avant l'instruction, H L contient un deux trois cinq hexa, A contient 12, et la case mémoire d'adresse un deux trois cinq hexa contient 27. L'instruction charge dans A le contenu de la case pointée par H L. Après, A contient donc 27, et H L n'a pas changé.

### Sur le Z quatre-vingts : L D r, parenthèse H L

Une paire de registres, H L, est utilisée comme pointeur mémoire. L'instruction L D r, parenthèse H L, tient sur un seul octet : zéro un, puis les trois bits du registre, puis un un zéro, avec le même codage des registres que pour L D r virgule n.

Un exemple : charger dans C le contenu de la case pointée par H L. Le registre C a pour code zéro zéro un, ce qui donne l'octet quatre E hexa.

## L’adressage indexé

Définition : dans l'adressage indexé, l'adresse est contenue dans un registre, additionnée à une constante, pour accéder à une valeur stockée en mémoire. L'espace d'adressage est grand.

Un exemple : L D A, parenthèse I X plus 3. Avant l'instruction, I X contient un deux trois cinq hexa, A contient 12, et la case d'adresse un deux trois huit hexa contient 42. L'adresse lue est I X plus 3, soit un deux trois cinq plus trois, c'est-à-dire un deux trois huit hexa. Après l'instruction, A contient 42, et I X n'a pas changé.

## Fiche récapitulative

À retenir.

L'adressage immédiat : la valeur est dans l'instruction ; c'est rapide, mais la plage est limitée. Sur le Z quatre-vingts, L D r virgule n, sur 2 octets ; sur le PIC, MOV L W k.

L'adressage direct : l'adresse de la donnée est dans l'instruction ; l'espace est limité. Sur le Z quatre-vingts, L D A, parenthèse n n, sur 3 octets, adresse poids faible d'abord ; sur le PIC, MOV F f virgule d.

L'adressage indirect : l'adresse est dans un registre qui sert de pointeur ; l'espace est grand. Sur le Z quatre-vingts, L D r, parenthèse H L, sur 1 octet.

L'adressage indexé : l'adresse vaut un registre plus une constante, comme dans L D A, parenthèse I X plus d.

Les codes Z quatre-vingts : L D r virgule n s'écrit zéro zéro, r r r, un un zéro, suivi de n ; L D r, parenthèse H L s'écrit zéro un, r r r, un un zéro. Les registres B, C, D, E, H, L ont pour codes zéro à cinq, et A a pour code sept.
