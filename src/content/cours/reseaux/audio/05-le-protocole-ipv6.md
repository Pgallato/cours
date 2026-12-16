---
source: 2489e2981d646f7b4fe07c867a9f26e815c19046
---

## Principes élémentaires du protocole IPv6

Définition : I P V six est le successeur d'I P V quatre, dont il reprend l'objectif fonctionnel.

I P V six a été conçu pour résoudre différents problèmes d'I P V quatre, répondre à la croissance fulgurante des demandes d'adresses, et préparer un Internet sans I P V quatre. Sa mise en place a nécessité la réécriture complète de plusieurs protocoles.

Définition : une adresse I P V six tient sur cent vingt-huit bits. Elle se note en hexadécimal, par blocs de seize bits, chacun allant de quatre zéros à quatre F, séparés par des deux-points. Les principes de masque, de réseau et d'hôte sont les mêmes qu'en I P V quatre. On peut abréger l'adresse de deux façons : en supprimant les zéros non significatifs de chaque bloc, et en remplaçant par deux deux-points consécutifs une suite de blocs nuls. Attention, ce remplacement ne se fait qu'une seule fois par adresse.

Quelques exemples de notation. Une adresse complète de huit blocs, qui commence par deux mille un, puis zéro D B huit, puis six blocs, dont les cinq premiers sont nuls et le dernier vaut CAFE. Abrégée, elle devient deux mille un, deux-points, D B huit, deux fois deux-points, CAFE. Les autres exemples sont deux adresses abrégées de la même façon, et l'adresse de bouclage, qui s'écrit simplement deux fois deux-points, un.

Dans une U R L, pour préciser le port, on place l'adresse entre crochets, puis deux-points et le numéro de port, par exemple huit mille quatre-vingts.

Important : en I P V six, une station a généralement plusieurs adresses, éventuellement plusieurs sur le même segment.

## La segmentation en IPv6

### Sous-réseau en IPv6

La notation inspirée du CIDR est la seule utilisée pour indiquer un masque, et il n'y a pas de notion de classe en I P V six. Le découpage en sous-réseaux est autorisé jusqu'à slash soixante-quatre, puis en slash cent vingt-sept et slash cent vingt-huit.

### L'adresse locale au lien (Link-Local)

Définition : l'adresse locale au lien, dite Link-Local, permet de communiquer sur le lien avec les voisins.

Attention : l'adresse Link-Local est indispensable au fonctionnement d'I P V six, mais elle n'est pas routable. Nous la reverrons en détail avec I C M P V six.

### L'adresse locale (Unique-Local)

Définition : les adresses Unique-Local correspondent aux adresses privées d'I P V quatre.

Attention : comme pour I P V quatre, elles ne sont pas routables sur Internet, mais elles peuvent être routées dans un réseau d'entreprise.

### L'adresse globale (Global-Unicast)

Définition : les adresses Global-Unicast sont les adresses publiques, utilisables sur Internet.

### Plages remarquables ou réservées en IPv6

Voici les plages à connaître.

Deux-points deux-points slash huit est réservé. Il contient notamment deux-points deux-points slash cent vingt-huit, l'adresse indéfinie, et deux-points deux-points un slash cent vingt-huit, l'adresse de bouclage, l'équivalent de cent vingt-sept point zéro point zéro point un en I P V quatre.

Deux mille deux-points deux-points slash trois est l'espace d'adressage public, celui d'Internet.

Deux mille un deux-points D B huit deux-points deux-points slash trente-deux est réservé à la documentation.

F C zéro zéro deux-points deux-points slash sept regroupe les adresses Unique-Local. On y distingue F C zéro zéro slash huit, pour les adresses à affectation centralisée, et F D zéro zéro slash huit, pour les adresses attribuées localement.

F E quatre-vingts deux-points deux-points slash dix regroupe les adresses Link-Local.

F E C zéro deux-points deux-points slash dix regroupe les adresses Site-Local, obsolètes mais encore présentes dans Windows.

Et F F zéro zéro deux-points deux-points slash huit regroupe les adresses de multicast.

D'autres plages sont ou ont été réservées pour la transition ; elles sont présentées plus loin.

### Adresses de multicast IPv6

Voici quelques adresses de multicast de portée Link-Local, qui commencent toutes par F F zéro deux, deux fois deux-points. F F zéro deux deux-points deux-points un : tous les systèmes. Deux-points deux-points deux : tous les routeurs. Deux-points deux-points cinq : les routeurs O S P F version trois. Et deux-points deux-points neuf : les routeurs RIP-ng.

Remarque : I G M P n'existe plus en I P V six. Il est remplacé par Multicast Listener Discovery, M L D, qui fait partie d'I C M P V six.

## Le routage local en IPv6

Le routage local fonctionne presque comme en I P V quatre. On y retrouve les routes statiques, les routes des segments connectés, la passerelle par défaut, les routes affectées dynamiquement, et la priorité de certaines routes sur d'autres.

### Sélection de l'adresse source en IPv6

Le choix de l'adresse source s'appuie sur un mécanisme de priorité fondé sur des étiquettes. En substance, dans l'ordre de priorité : en premier, deux-points deux-points un slash cent vingt-huit, l'adresse de bouclage. Ensuite, deux-points deux-points slash zéro : c'est elle qui fait généralement préférer I P V six à I P V quatre. Puis viennent les mécanismes de transition. Et enfin les adresses Unique-Local.

## Transition vers IPv6

### Anciens mécanismes

Différents mécanismes de transition ont existé. Six to four utilisait la plage deux mille deux deux-points deux-points slash seize, et l'adresse anycast cent quatre-vingt-douze point quatre-vingt-huit point quatre-vingt-dix-neuf point un. Six r d est en cours de déploiement, mais manifestement peu utilisé. Teredo crée un tunnel I P V six sur U D P à travers le NAT, et utilise la plage deux mille un, deux-points, quatre zéros, deux-points deux-points slash trente-deux. NAT soixante-quatre, D N S soixante-quatre et quatre cent soixante-quatre X LAT sont des traducteurs de protocole qui utilisent la plage soixante-quatre deux-points F F neuf B deux-points deux-points slash quatre-vingt-seize ; ils sont manifestement peu utilisés. Enfin, les adresses compatibles I P V quatre, formées de deux fois deux-points suivis d'une adresse I P V quatre, en slash quatre-vingt-seize, sont devenues obsolètes.

### Dual-stack IPv4 + IPv6

Définition : un hôte en dual-stack possède deux piles configurées et utilisables, l'une en I P V quatre, l'autre en I P V six.

C'est la solution la plus répandue, les autres mécanismes étant peu utilisés ou abandonnés.

### Où éteindre IPv4 ?

Sur les réseaux récents, on peut désactiver I P V quatre à plusieurs endroits. Sur tous les hôtes qui n'ont pas besoin d'accéder directement à Internet. Dans les enclaves d'administration, si les équipements le permettent. Sur certains segments qui bénéficient de services de traduction en bordure. Et partout à l'intérieur d'un réseau si quatre cent soixante-quatre X LAT est déployé, même pour les clients qui veulent accéder à des hôtes uniquement I P V quatre.

### Fragmentation et MTU en IPv6

Attention : en I P V six, les routeurs ne fragmentent plus les paquets.

La MTU minimale passe à mille deux cent quatre-vingts octets, contre soixante-huit en I P V quatre. La source découvre la MTU du chemin grâce au mécanisme P M T U d, qu'on verra avec I C M P V six, et fragmente elle-même si nécessaire, ce qui allège la charge des routeurs.

## Fiche récapitulative

À retenir.

Une adresse I P V six : cent vingt-huit bits, huit blocs de seize bits en hexadécimal ; les deux deux-points consécutifs ne s'utilisent qu'une seule fois par adresse.

Les sous-réseaux : uniquement en notation CIDR, jusqu'à slash soixante-quatre, puis slash cent vingt-sept et slash cent vingt-huit ; pas de classes.

Link-Local : F E quatre-vingts slash dix, indispensable et non routable.

Unique-Local : F C zéro zéro slash sept, dont F D zéro zéro slash huit pour les adresses attribuées localement ; c'est l'équivalent des adresses privées.

Global-Unicast : deux mille slash trois ; et pour la documentation, deux mille un deux-points D B huit slash trente-deux.

Les adresses spéciales : deux-points deux-points slash cent vingt-huit, l'indéfinie ; deux-points deux-points un slash cent vingt-huit, le bouclage ; F F zéro zéro slash huit, le multicast.

Et la MTU : mille deux cent quatre-vingts octets au minimum, sans fragmentation par les routeurs, grâce à P M T U d.
