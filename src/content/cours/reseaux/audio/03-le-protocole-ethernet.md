---
source: 6ad26bb204c997986a00e26e95811b507cd017a8
---

## Principes élémentaires de l'Ethernet

Définition : Ethernet est la norme I triple E huit cent deux point trois, ou I S O huit mille huit cent deux tiret trois, qui décrit un réseau de type C S M A slash C D.

Ethernet a supplanté de nombreux réseaux grâce à sa simplicité. Initialement en bus, il fonctionne aujourd'hui en réalité en point à point au niveau physique, la couche 1, bien que la logique de bus soit conservée au niveau liaison, la couche 2.

### Le principe du CSMA

Définition : C S M A signifie Carrier Sense Multiple Access, l'accès multiple avec détection de porteuse.

Toutes les stations communiquent sur le même média. Une station qui veut émettre vérifie d'abord que le média est libre, puis émet son message. Malgré cette précaution, des collisions se produisent parfois.

Des variantes mineures de C S M A existent pour ordonnancer l'émission de chaque station. En mode non persistant : si le canal est libre, la station émet immédiatement ; sinon, elle réessaie après un délai aléatoire. En mode persistant : si le canal est libre, la station émet immédiatement ; s'il est occupé, elle émet dès qu'il se libère. Le risque de collision est donc élevé au moment où le canal se libère. Enfin, en mode p-persistant : si le canal est libre, la station émet après un délai aléatoire, y compris après une collision.

### La détection de collision (CD)

Définition : en C S M A slash C D, on détecte la collision, en anglais Collision Detection. C'est le procédé employé sur l'Ethernet filaire, I triple E huit cent deux point trois.

La station qui émet écoute aussi ce qu'elle émet. Si elle détecte une collision, elle émet un signal de bourrage. Cette détection s'appuie sur les propriétés du codage Manchester.

### L'évitement de collision (CA)

Définition : en C S M A slash C A, on prévient la collision par conception, en anglais Collision Avoidance. C'est le procédé employé sur l'Ethernet sans fil, I triple E huit cent deux point onze.

Il repose sur cinq règles. Si le canal est libre depuis un certain temps, la station émet une trame. Chaque trame émise est systématiquement acquittée. Si le canal est occupé, la station attend un délai aléatoire. Un intervalle de temps est laissé entre deux trames sur un même canal. Et une trame non acquittée est considérée comme ayant subi une collision.

### La résolution de collision (CR)

Définition : en C S M A slash C R, on gère la collision par conception, en anglais Collision Resolution. C'est le procédé employé sur les réseaux CAN, qui reposent sur des messages à priorité, et non à adresses.

Si le support est libre, la station émet sa trame ; sinon, elle attend et réémet dès qu'il se libère. En cas de collision, c'est la trame la plus prioritaire qui est émise.

## Les évolutions d'Ethernet par leurs normes

### Le bus Ethernet en câble coaxial

Le 10 Base 5, en 1983 : un débit de dix mégabits par seconde sur un câble coaxial blindé de cinquante ohms, une portée de cinq cents mètres, un raccordement par MAU et un codage Manchester.

Le 10 Base 2, en 1985 : un câble coaxial fin et non blindé, le thin Ethernet, des connecteurs B N C, et une portée de deux cents mètres.

Ces bus présentaient toutefois plusieurs inconvénients. L'accès physique au bus était parfois difficile. Pour raccorder une station, il fallait ouvrir le bus, c'est-à-dire couper le câble coaxial et y insérer un té. La MAU pouvait causer des problèmes. Et les bouchons qui garantissent l'impédance de la ligne n'étaient pas toujours remis en place correctement.

### L'Ethernet en paire torsadée : 10BaseT

Le 10 Base T est l'ancêtre de ce que nous connaissons aujourd'hui. La topologie physique en bus y est remplacée par une étoile. Le raccordement d'un équipement est simplifié grâce au concentrateur, le hub. Le hub sert de répéteur de signal ; il peut détecter les collisions et les amplifier, pour que le réseau redémarre plus vite. Le fonctionnement reste cependant en semi-duplex. Puis le 100 Base T fait passer le débit à cent mégabits par seconde, avec des hubs bi-vitesse, dits dual-speed.

### L'Ethernet commuté : Fast Ethernet

Le 100 Base T X apporte une révolution : la commutation de paquets. Le commutateur découpe le bus en liaisons point à point. Il élimine les collisions en mettant les paquets en mémoire. Et il sait lire les adresses MAC, ce qui lui évite de diffuser une trame à une station non concernée.

Le Fast Ethernet existe sur paire torsadée, c'est le 100 Base T X, et sur fibre optique, c'est le 100 Base F X. Il marque aussi le retour du codage N R Z : le 100 Base T combine le N R Z I, le codage quatre B cinq B et le M L T trois.

### Le Gigabit Ethernet

Son objectif principal est d'augmenter significativement les débits. Pour cela, la modulation d'impulsion en amplitude, PAM cinq, remplace le M L T trois. La modulation en treillis, T C M, remplace le quatre B cinq B. Et les quatre paires du câble sont utilisées.

### Et ensuite ?

De nombreuses évolutions existent ou sont en cours d'élaboration pour augmenter toujours plus les débits d'Ethernet et de ses supports, notamment pour la fibre. En jouant sur les encodages, les multiplexages, et sur la qualité des supports, qui réduit la probabilité de perte, on peut transmettre des trains de bits beaucoup plus vite.

À retenir : malgré toutes ces évolutions, la trame Ethernet elle-même n'a presque pas changé.

### Les normes du Wi-Fi

Principe fondamental : le Wi-Fi fait transiter des trames Ethernet, de couche 2, par radio.

Les normes successives ont principalement fait évoluer quatre choses. La modulation : O F D M depuis la fin du huit cent deux point onze b, puis O F D M A depuis le huit cent deux point onze a x. Les bandes de fréquences. L'affectation des canaux. Et le MIMO, apparu avec le huit cent deux point onze n : quatre canaux en n, huit en a c et en a x, seize en b e.

Les noms commerciaux correspondent aux normes de la façon suivante. Wi-Fi 1, c'est le huit cent deux point onze b. Wi-Fi 2, le point onze a. Wi-Fi 3, le point onze g. Wi-Fi 4, le point onze n. Wi-Fi 5, le point onze a c. Wi-Fi 6, le point onze a x. Et Wi-Fi 7, le point onze b e.

## Adressage : qui parle avec qui ?

Dans un système multiplexé, il faut savoir qui échange avec qui. Trois techniques le permettent. L'adressage, comme dans Ethernet, I P ou T C P, avec les ports. Le canal dédié, par exemple un câblage ou un canal radio réservé. Et la priorité, comme dans les réseaux CAN ou DMX.

### La trame Ethernet IEEE 802.3

La trame Ethernet I triple E huit cent deux point trois est une suite de champs, dans cet ordre. D'abord le préambule : sept octets de pré-synchronisation d'horloge, une alternance de un et de zéro. Puis la synchronisation : un octet qui marque le départ du contenu de la trame, un zéro un zéro un zéro un un. Puis la destination : l'adresse du destinataire, sur six octets. Puis la source : l'adresse de l'émetteur, sur six octets. Puis la taille des données utiles, de zéro à cinq D C hexa, c'est-à-dire de zéro à mille cinq cents. Puis les données, la charge utile, de quarante-six à mille cinq cents octets. Et enfin le contrôle : un code de contrôle d'intégrité sur quatre octets, le C R C.

### La trame Ethernet II

La trame Ethernet II a presque la même structure. Le préambule y est décrit comme soixante-deux bits de pré-synchronisation d'horloge, suivis de deux bits de synchronisation, un un. Viennent ensuite la destination et la source, sur six octets chacune. Puis le type des données, c'est-à-dire un numéro de protocole, sur deux octets. Puis les données, de quarante-six à mille cinq cents octets. Et le contrôle d'intégrité sur quatre octets, le C R C.

Remarque : la différence entre les deux trames, c'est que le champ taille de la huit cent deux point trois est remplacé par le champ type dans Ethernet II.

### La commutation Ethernet

Prenons l'exemple de deux stations A et C qui veulent émettre vers D. Leurs trames peuvent partir en même temps, car le switch évite toute collision : il stocke les trames, lit leur adresse de destination, puis les envoie l'une après l'autre, uniquement sur le port où D est connecté. C'est ce que montre l'animation de cette partie.

### Le protocole ARP

Définition : au départ, les stations ne se connaissent pas. A R P, Address Resolution Protocol, est le protocole qui permet de découvrir l'adresse d'une station distante.

Le principe est d'appeler la station concernée en broadcast, pour obtenir son adresse MAC à partir de son adresse I P. La station envoie en broadcast un message dont l'adresse de destination est l'adresse MAC de diffusion, F F partout, sur les six octets. Ce message demande en substance : quelle adresse MAC possède cette adresse I P ? Et la station concernée répond en unicast : je suis à cette adresse.

Le détail des paquets A R P sera étudié en TP.

### Le domaine de broadcast

Si toutes les machines du monde diffusaient leurs requêtes A R P, le réseau serait vite saturé.

La solution consiste à segmenter le réseau en petits réseaux de quelques machines, chacun doté d'un routeur de sortie. Cela nécessite par exemple un ou plusieurs switches dédiés, et soit un routeur avec autant de cartes réseau que de segments, soit plusieurs routeurs.

### Le réseau local virtuel (VLAN)

Définition : le VLAN est la solution aux matériels multiples. On insère un numéro de réseau virtuel dans les trames, pour multiplexer plusieurs réseaux sur le même matériel sans les mélanger.

Le VLAN est défini par la norme I triple E huit cent deux point un Q, et on utilise habituellement les termes anglais trunk et tag. Concrètement, on insère quatre octets dans la trame Ethernet, juste après les adresses, puis on recalcule la F C S.

Ces quatre octets forment l'étiquette VLAN. Les seize premiers bits sont le Tag Protocol ID, qui vaut huit mille cent hexa pour le huit cent deux point un Q. Les seize bits suivants sont le Tag Control Information, réparti en trois champs. Le Priority Code Point donne la priorité au sein des VLAN. Le Canonical Format ID est un bit de compatibilité entre Ethernet et TokenRing. Et le VLAN ID est le numéro du VLAN, de un à quatre mille quatre-vingt-quatorze ; zéro et quatre mille quatre-vingt-quinze sont réservés.

Remarque : il est possible d'encapsuler un VLAN dans un VLAN avec la norme huit cent deux point un a d, dite Q in Q.

### Le pont

Définition : un pont est un dispositif qui relie deux éléments, avec ou sans conversion de média.

On rencontre des ponts dans plusieurs cas : un modem-routeur en mode pont, dont les fonctions de routage et les services sont désactivés ; un pont radio entre deux bâtiments ; la segmentation d'un domaine de broadcast. Et, par extension, un tunnel entre deux modems, ou l'encapsulation dans un autre protocole, comme I P over A T M.

### Détection de boucles

Si deux switches sont reliés par deux câbles, un paquet peut tourner indéfiniment entre eux. C'est notamment le cas des broadcasts A R P, qui peuvent s'accumuler : on appelle ce phénomène une tempête de broadcast.

Pour l'éviter, on peut câbler soigneusement le réseau, de façon à n'obtenir qu'une structure hiérarchique. Les switches intelligents savent aussi détecter les boucles, notamment grâce aux normes I triple E huit cent deux point un d et huit cent deux point un a q.

### Principe du Spanning Tree Protocol (STP)

Le Spanning Tree Protocol, S T P, fonctionne ainsi. Le switch qui a le plus petit identifiant est élu racine. Les liens qui permettent de joindre la racine sont marqués. Sur chaque réseau, on choisit le port délégué de moindre coût. Les autres ports sont bloqués, mais pourront servir de secours. Et les switches échangent ces informations dans des trames appelées Bridge Protocol Data Units, les B P D U.

La figure de cette partie donne un exemple avec six switches, numérotés 3, 92, 24, 8, 34 et 12, reliés par six réseaux. Le switch 3, qui a le plus petit identifiant, est la racine ; ses deux ports sont des ports délégués. Chacun des autres switches a un port racine, celui qui mène vers la racine. Et le port du switch 12 sur le dernier réseau est bloqué : c'est lui qui casse la boucle.

### Évolutions du STP

Le Rapid STP accélère la convergence de S T P et rend les changements de topologie plus efficaces. Le Per-VLAN Spanning Tree fait fonctionner S T P au-dessus des VLAN ; il est propre à Cisco. Le Multiple Spanning Tree Protocol, huit cent deux point un s, est l'évolution normalisée de P V S T, compatible avec R S T P. Et le Shortest Path Bridging, huit cent deux point un a q, rassemble ou enrichit différentes normes, dont R S T P, M S T P, M M R P et L A C P.

### Contrôle de flux en Ethernet commuté

Que se passe-t-il si de nombreuses stations veulent contacter la même station en même temps ? Plusieurs solutions existent. On peut mettre les trames en mémoire et les envoyer dès que possible. On peut envoyer volontairement du brouillage aux autres stations, pour créer une congestion et ralentir leur débit. Ou on peut supprimer des trames, ce qui reporte le problème de congestion sur les couches supérieures.

### Alimentation par le réseau (PoE)

Il arrive qu'on veuille installer une borne Wi-Fi à un endroit dépourvu d'alimentation électrique. La solution, c'est l'alimentation par le réseau, le P o E : on utilise les paires du câble réseau pour transporter un courant continu et son retour. En mode A, sur les paires de données. En mode B, sur les paires supplémentaires. Et en mode quatre P P o E, sur les quatre paires.

La norme huit cent deux point trois a f, le P o E, fournit environ treize watts sous quarante-huit volts. La huit cent deux point trois a t, le P o E plus, fournit environ vingt-cinq watts sous cinquante-cinq volts. La huit cent deux point trois b t, le P o E plus plus et le quatre P P o E, fournit de cinquante à soixante-dix watts. Enfin, le PoDL, huit cent deux point trois b u, n'utilise qu'une seule paire, pour le 10 Base T 1 et ses successeurs.

### Agrégation de liens

Quand le lien principal vers le datacenter, le trunk, est saturé, on peut recourir à l'agrégation de liens. Elle est définie par la norme huit cent deux point un a x, historiquement huit cent deux point trois a d, et par le Link Aggregation Control Protocol, L A C P. Elle permet de rassembler plusieurs ports pour qu'ils se comportent comme un seul ; de gérer dynamiquement l'apparition, la disparition et la reprise d'un ou de plusieurs ports ; et de respecter certaines contraintes, par exemple ne pas trop mélanger l'ordre des paquets.

## Fiche récapitulative

À retenir.

Ethernet, c'est l'I triple E huit cent deux point trois, en C S M A slash C D. Le Wi-Fi, c'est l'I triple E huit cent deux point onze, en C S M A slash C A. Et le bus CAN utilise le C S M A slash C R.

La trame : préambule, délimiteur de début, adresse de destination sur six octets, adresse source sur six octets, taille ou type sur deux octets, données de quarante-six à mille cinq cents octets, et F C S sur quatre octets, le C R C.

Hub ou switch : le hub est un répéteur, en semi-duplex, avec des collisions. Le switch mémorise les trames, lit l'adresse MAC de destination, et travaille en point à point.

A R P : un broadcast vers l'adresse F F partout, qui demande quelle MAC correspond à cette I P ; la réponse revient en unicast.

Le VLAN huit cent deux point un Q : quatre octets de plus, un T P I D égal à huit mille cent hexa, et un T C I composé du P C P, du C F I et du numéro de VLAN, de un à quatre mille quatre-vingt-quatorze.

S T P : le plus petit identifiant devient la racine ; on distingue ports racine, ports délégués et ports bloqués, gardés en secours ; les informations circulent dans des B P D U.

Et le P o E : environ treize watts en huit cent deux point trois a f, environ vingt-cinq watts en huit cent deux point trois a t.
