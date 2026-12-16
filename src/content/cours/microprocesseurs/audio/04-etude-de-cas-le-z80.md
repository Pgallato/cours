---
source: 537f1368f2a8e5d93e46fcbc236df906c881897c
---

## Présentation du Z80 || Présentation du Z quatre-vingts

Le Z quatre-vingts est fabriqué par Zilog depuis 1976. C'est un microprocesseur 8 bits : toutes les données qu'il traite sont codées sur 8 bits. Il descend de la famille de microprocesseurs Intel 8080, et peut être qualifié de premier circuit évolué. Très peu coûteux à l'époque, il a été extrêmement utilisé. Il se présente dans un boîtier DIP de 40 broches.

## Architecture interne

Le schéma-bloc complet du Z quatre-vingts fait apparaître plusieurs ensembles.

D'abord, deux jeux de registres généraux. Le jeu principal comprend l'accumulateur A, le registre d'indicateurs F, et les registres B, C, D, E, H et L. Le jeu alternatif comprend les mêmes registres, notés avec un prime : A prime, F prime, B prime, et ainsi de suite jusqu'à L prime.

Ensuite, des registres spécialisés de 16 bits : les registres d'index I X et I Y, le pointeur de pile S P et le compteur programme PC, ainsi que le vecteur d'interruption I et le registre de rafraîchissement mémoire R.

On trouve aussi une ALU 8 bits, alimentée par deux verrous, en anglais latches, depuis le bus de données interne ; le registre d'instruction, suivi du décodeur d'instruction ; des tampons, ou buffers, vers le bus d'adresses externe, de A zéro à A quinze, et vers le bus de données externe, de D zéro à D sept. Enfin, un bloc de contrôle des interruptions, avec les entrées N M I barre et I N T barre, et les blocs de contrôle du bus, de lecture et d'écriture, de synchronisation et du système, qui gèrent les broches de contrôle.

Une version simplifiée de ce schéma sert de base à la suite du chapitre. Sur cette figure, la logique d'horloge cadence l'unité de contrôle. L'unité arithmétique et logique, le registre d'instruction, l'unité de contrôle et la logique d'interface de bus d'un côté, les accumulateurs A et A prime, les registres de données et d'état, le pointeur de pile et le compteur programme de l'autre, sont tous reliés par le bus de données interne de 8 bits, qui rejoint le bus système à travers la logique d'interface de bus.

### Logique d’horloge

La logique d'horloge évite à l'utilisateur de réaliser tout un circuit d'horloge à l'extérieur : il suffit de placer un oscillateur entre deux broches du Z quatre-vingts, V C C et C L K. Elle génère le timing nécessaire au bon fonctionnement et à la synchronisation interne du CPU, l'unité centrale de traitement.

### ALU

L'ALU du Z quatre-vingts travaille sur 8 bits. Le cours en montre une réalisation : des opérateurs arithmétiques, comme l'addition ou la multiplication, des portes ET, OU, OU exclusif et un inverseur calculent tous en parallèle sur les mêmes opérandes, et un multiplexeur choisit le résultat à transmettre à l'accumulateur, validé par le signal Acc Ena.

### R I : le registre d’instruction

Le registre d'instruction est un registre 8 bits, formé de 8 bascules D. Au début de chaque instruction, il fait trois choses. Il prend en compte le mot qui arrive sur le bus de données, en sachant que c'est une instruction. Il le compare avec la table des instructions du Z quatre-vingts. Puis il donne des ordres de manière séquentielle à l'unité de contrôle.

Un exemple : le début de l'instruction n. Le mot un zéro un zéro, zéro zéro zéro zéro, soit A zéro hexa, arrive sur le bus de données. La table d'instructions indique que A zéro hexa correspond à AND B, le ET logique entre A et B, et l'unité de contrôle envoie les ordres correspondants à l'ALU.

### Logique d’interface de bus

La logique d'interface de bus isole la substantifique moelle du CPU par rapport au monde extérieur, comme on le verra avec l'interface mémoire.

### A : l’accumulateur

L'accumulateur A est le registre de travail du Z quatre-vingts. C'est un registre de 8 bits.

### Les registres B, C, D, E, H, L

Le Z quatre-vingts possède six registres : B, C, D, E, H et L. Ils jouent le rôle de mémoires temporaires de 8 bits, et peuvent travailler par paires pour former des registres de 16 bits : B C, D E et H L. Une paire permet de stocker une adresse, ou le résultat partiel d'une multiplication.

La paire H L, écrite entre parenthèses, sert dans les instructions qui font référence à un accès mémoire.

Un exemple : l'instruction L D REG, parenthèse H L, qui charge un registre avec le contenu de la case pointée par H L. Le contenu de l'adresse formée par les registres H et L est transféré dans le registre. Si H vaut zéro deux hexa et L vaut A cinq hexa, c'est le contenu de la case mémoire zéro deux A cinq hexa qui est envoyé dans le registre.

### P C : le compteur programme

Le PC est un registre 16 bits qui assure la synchronisation des informations. Son contenu est envoyé sur le bus d'adresses pour aller chercher le contenu des mémoires qui contiennent le programme. Il est remis à zéro par le reset. Il est automatiquement incrémenté entre chaque instruction, afin d'aller chercher l'instruction suivante de manière séquentielle. Et il est automatiquement modifié par les instructions de type JUMP ou CALL.

### S P : le pointeur de pile

Le S P est un registre 16 bits qui contient une adresse : celle du dessus de la pile.

Définition : une pile est une zone de mémoire RAM gérée différemment d'une mémoire classique. C'est une mémoire de type LIFO, Last In, First Out, très simple à gérer et rapide d'accès. Les cases mémoire sont comme entassées les unes sur les autres, et les données sont chargées en les empilant.

Remarque : voici ce qu'en dit une documentation constructeur, celle des AVR. Lors des interruptions et des appels de sous-programmes, l'adresse de retour contenue dans le PC est rangée dans la pile. La pile est allouée dans la SRAM de données : sa taille n'est limitée que par la taille totale de la SRAM et par l'usage qui en est fait. Tout programme doit initialiser le S P dans la routine de reset, avant d'appeler des sous-programmes ou d'autoriser les interruptions.

## Architecture externe : horloge et alimentation

### CLOCK

L'entrée CLOCK est l'horloge de cadencement du microprocesseur. Elle cadence, on dit aussi qu'elle séquence, toutes les opérations internes de traitement de l'information, et elle synchronise les entrées-sorties, les interruptions, et ainsi de suite. À l'époque du Z quatre-vingts, il s'agissait d'une seule broche, la broche 6, C L K.

Un exemple : et maintenant ? Les horloges d'un STM32. Sur un microcontrôleur STM32, trois sources différentes peuvent produire l'horloge principale, SYSCLK. Premièrement, un quartz externe à haute vitesse, de 1 à 25 mégahertz, appelé H S E, qui peut alimenter une PLL. Deuxièmement, un oscillateur RC interne de 16 mégahertz, appelé H S I, ajustable par logiciel, qui peut aussi alimenter une PLL. Troisièmement, un oscillateur RC interne multivitesse, appelé M S I, ajustable par logiciel, capable de produire sept fréquences, de 65 kilohertz à 4,2 mégahertz, chacune environ le double de la précédente. À partir de ces sources, l'arbre d'horloge du STM32 distribue, par des multiplexeurs et des diviseurs, des horloges différentes au cœur, aux bus et à chaque périphérique.

### Alimentation

À l'époque, le Z quatre-vingts s'alimentait en 5 volts, comme tout circuit TTL, par la broche 11, V C C, et la broche 29, la masse.

Aujourd'hui, les microcontrôleurs comportent plusieurs paires de broches d'alimentation. Le schéma de connexions minimales recommandé pour un ds PIC 33 F impose un condensateur de découplage sur chaque paire de broches d'alimentation, à placer le plus près possible des broches. La boucle formée entre l'alimentation et la masse doit être la plus petite possible.

Les plages de tension se sont aussi élargies : un STM32 L 053 s'alimente entre 1,65 volt et 3,6 volts, un PIC 10 F 200 entre 2 volts et 5,5 volts.

## Architecture externe : les bus

### A zéro à A quinze : le bus d’adresses

Le bus d'adresses, de A zéro à A quinze, est un bus trois états de 16 bits, dont les sorties sont actives à l'état haut. Il est unidirectionnel : c'est le microprocesseur qui envoie une adresse pour choisir la case mémoire dont il veut lire le contenu.

### D zéro à D sept : le bus de données

Le bus de données, de D zéro à D sept, est un bus trois états de 8 bits, en entrée comme en sortie, actif à l'état haut. Il est bidirectionnel : il sert à récupérer les instructions dans la mémoire programme, mais aussi à stocker des informations dans une mémoire que le microprocesseur aura sélectionnée par son bus d'adresses.

## Architecture externe : SYSTEM CONTROL

Six broches de sortie permettent au microprocesseur de commander les différents périphériques qui gravitent autour de lui. Sur la page, une barre oblique après le nom indique un signal actif à l'état bas ; on la dit « barre ».

M 1 barre est une sortie active à l'état bas. Elle indique que le microprocesseur est en train d'aller chercher une instruction en mémoire : c'est l'opcode fetch.

M R E Q barre est une sortie trois états, active à l'état bas. Elle indique que le bus d'adresses contient une adresse valable pour lire ou écrire en mémoire.

I O R Q barre est une sortie trois états, active à l'état bas. Elle indique que la partie basse du bus d'adresses, de A zéro à A sept, contient l'adresse valable d'un périphérique, ou bien qu'un vecteur d'interruption peut être placé sur le bus de données.

R D barre est une sortie trois états, active à l'état bas. Elle indique que le CPU veut lire en mémoire ou sur un périphérique : le bus de données est alors entrant.

W R barre est une sortie trois états, active à l'état bas. Elle indique que le CPU veut écrire en mémoire ou sur un périphérique : le bus de données est alors sortant.

Quelques remarques sur ces signaux. Le signal M 1 barre n'a aucun intérêt pour la compréhension du système. M R E Q barre est utilisé pour le décodage d'adresses mémoire. I O R Q barre est utilisé pour le décodage d'adresses de la zone d'entrées-sorties. Avec R D barre, une mémoire ou un périphérique peut envoyer une information sur le bus de données ; avec W R barre, il peut en recevoir une.

## Architecture externe : CPU CONTROL

Quatre broches d'entrée et une de sortie permettent à l'opérateur ou au système de commande de contrôler autoritairement le fonctionnement du microprocesseur.

Attention : en agissant sur l'une de ces entrées, on dérange le microprocesseur dans son travail. On l'arrête, on le met en attente, ou on lui ordonne de faire un autre travail plus urgent ; dans ce dernier cas, il n'est pas obligé d'accepter.

### HALT barre

HALT barre est une sortie active à l'état bas. Elle indique que le CPU a exécuté une instruction HALT.

### WAIT barre

WAIT barre est une entrée active à l'état bas. Elle indique que la mémoire ou le périphérique n'est pas prêt à être accédé. Le microprocesseur attend que cette entrée redevienne inactive pour reprendre le cours normal de son travail.

### I N T barre

I N T barre est une entrée active sur niveau bas. Elle est activée par un périphérique qui signale qu'il désire qu'on s'occupe de lui. Le microprocesseur finit l'instruction en cours d'exécution, puis accepte le dialogue avec le périphérique, à condition qu'il ait été programmé pour accepter les interruptions. Cette interruption débranche le CPU à l'adresse zéro zéro trois huit hexa.

### N M I barre

N M I barre est une entrée active sur front descendant. Cette demande d'interruption est plus prioritaire que I N T, et elle ne peut pas être refusée. Elle débranche le CPU à l'adresse zéro zéro six six hexa. Le PC est automatiquement sauvegardé, et la sortie d'interruption ramène le PC à l'endroit où il avait été sauvegardé.

### RESET barre

RESET barre est une entrée active à l'état bas. C'est l'entrée la plus importante du microprocesseur. Quand elle est active, le PC est mis à zéro et le CPU est initialisé : les interruptions sont invalidées. Pendant la phase de reset, les bus de données et d'adresses sont en haute impédance, c'est-à-dire dans le troisième état.

## Architecture de base avec un Z80 || Architecture de base avec un Z quatre-vingts

Un système minimal autour d'un Z quatre-vingts comprend plusieurs éléments. Un oscillateur sur l'entrée d'horloge. Un bouton départ sur RESET barre. Un montage « appuyer pour souffler » relié à WAIT barre. Des ordres de réquisition sur I N T barre et N M I barre. Une ROM et une RAM, sélectionnées par M R E Q barre et le bus d'adresses, lues grâce à R D barre, la RAM étant écrite grâce à W R barre. Un buffer d'entrées relié à un clavier, lu grâce à I O R Q barre et R D barre. Et un buffer de sorties relié à un afficheur, écrit grâce à I O R Q barre et W R barre.

La figure de cette partie montre ce système : le bus d'adresses dessert la ROM et la RAM, et le bus de données relie la ROM, la RAM et les deux buffers d'entrées et de sorties.

Les deux dernières diapos du cours donnent le schéma électrique complet d'une carte construite autour du Z quatre-vingts. Voici son organisation.

L'horloge : un oscillateur à quartz de 3,579 mégahertz, réalisé avec deux inverseurs 74 L S 14, produit le signal XTAL. Une bascule D 74 H C 74, dont la sortie Q barre est rebouclée sur l'entrée D, en divise la fréquence par deux pour fournir l'horloge du processeur, CPU CLK.

Le reset : un bouton RESET et un circuit RC, de 10 kilo-ohms et 10 microfarads, attaquent une seconde bascule 74 H C 74, qui synchronise le signal RESET envoyé au Z quatre-vingts et aux circuits d'entrées-sorties.

Les signaux de contrôle : des résistances de rappel de 10 kilo-ohms maintiennent WAIT barre, BUS R Q barre et I N T barre inactifs. Un bouton INTR permet de déclencher une interruption, et une LED commandée par un transistor B C 557 s'allume quand le Z quatre-vingts est en HALT.

Les mémoires : une EPROM 27 C 64, qui contient le programme, sélectionnée par ROM C E et lue grâce à R D barre ; et une RAM H M 62256, sélectionnée par RAM C E, lue grâce à R D barre et écrite grâce à W R barre.

Le décodage d'adresses : un circuit logique programmable GAL 16 V 8 reçoit M R E Q barre, I O R Q barre et certains bits d'adresse, A zéro, A un, A six, A sept, et A douze à A quinze. Il produit les sélections ROM C E, RAM C E, PORT zéro à PORT deux, GPIO 1, S CLK et LCD E.

L'alimentation : une entrée continue passe par une diode 1 N 4007, puis par un régulateur L M 7805 qui fournit le V C C de 5 volts, avec des condensateurs de découplage et une LED POWER.

La première figure de la carte reprend cette partie processeur sous forme de schéma-bloc simplifié ; elle précise que l'EPROM fait 8 kilo-octets et la RAM 32 kilo-octets.

La seconde page montre les entrées-sorties, toutes branchées sur le bus de données. Chaque circuit est validé par une porte NOR 4001, qui combine le signal de lecture ou d'écriture avec la sortie correspondante du décodeur : un verrou 74 H C 573 ne mémorise les données que lorsque W R barre et son signal de port sont actifs ensemble, tous deux à l'état bas.

Au port zéro deux hexa, un verrou 74 H C 573 commande les segments A à G et le point de deux afficheurs 7 segments à 4 chiffres, des L T C 4727 J R.

Au port zéro un hexa, un autre 74 H C 573 choisit le chiffre allumé, avec les sorties P C zéro à P C cinq, et commande les signaux BREAK et SPEAKER, un haut-parleur piloté par un transistor B C 327, avec une LED TONE.

Au port zéro zéro hexa, un buffer 74 H C 541, validé par R D barre et PORT zéro, place sur le bus les entrées P A zéro à P A six, munies de résistances de rappel de 10 kilo-ohms, ainsi que le bouton BP et la ligne R X D.

Enfin, un dernier 74 H C 573, validé par W R barre et GPIO 1, commande 8 LED.

La seconde figure de la carte résume ces quatre circuits d'entrées-sorties branchés sur le bus de données.

## Fiche récapitulative

À retenir.

Le Z quatre-vingts : Zilog, 1976, 8 bits, descendant de l'Intel 8080, architecture Von Neumann, CISC avec 158 instructions.

Les registres : A, l'accumulateur, sur 8 bits ; B, C, D, E, H et L, sur 8 bits, groupables en paires B C, D E et H L ; le PC et le S P, sur 16 bits ; et F, les indicateurs.

H L entre parenthèses désigne la case mémoire dont l'adresse est formée par H, le poids fort, et L, le poids faible.

Les bus : le bus d'adresses, de A zéro à A quinze, fait 16 bits et il est unidirectionnel. Le bus de données, de D zéro à D sept, fait 8 bits et il est bidirectionnel. Tous deux sont trois états.

Le contrôle système : M R E Q barre pour le décodage mémoire ; I O R Q barre pour le décodage des entrées-sorties, sur A zéro à A sept ; R D barre pour la lecture ; W R barre pour l'écriture ; M 1 barre pour l'opcode fetch.

Le contrôle du CPU : HALT barre, qui est une sortie ; WAIT barre ; I N T barre, active au niveau bas, masquable, qui renvoie en zéro zéro trois huit hexa ; N M I barre, active sur front descendant, non masquable, qui renvoie en zéro zéro six six hexa ; et RESET barre, qui met le PC à zéro et invalide les interruptions.
