---
source: 78722e2bc6067174c917c99ff9cc5a1371085173
---

## Les concepts élémentaires

Commençons par quelques définitions. Définition : un réseau, c'est l'ensemble des liaisons entre les équipements numériques.

Le mot réseau ne se limite pas à l'informatique : on parle aussi de réseau routier, de réseau sanguin ou de réseau social. En informatique, un réseau relie des équipements comme les ordinateurs, les switches ou les modems.

Définition : une norme, c'est une harmonisation de pratiques dans un domaine particulier, régie par une organisation. La portée d'une norme peut être un pays, un continent ou une technologie. Et les normes s'emploient dans de nombreux domaines : le Système International d'unités, le droit, avec les lois, la constitution ou les décrets, ou encore la linguistique.

Définition : un standard, c'est un ensemble de recommandations suivies par un groupe de personnes. Parmi les standards courants, on peut citer le PC, le langage PostScript ou l'écartement des voies ferrées. Plusieurs questions font débat. Un standard est-il un avantage, grâce à sa souplesse d'évolution, ou un frein à l'innovation ? Et une norme est-elle supérieure à un standard ?

Remarque, sur la différence entre norme et standard. En anglais, les deux mots ne se distinguent pas : on dit standard dans les deux cas. Et un standard est généralement piloté par des organisations privées.

Définition : un protocole, ce sont les règles à respecter pour communiquer entre deux systèmes. Ce cours aborde notamment Internet Protocol, I P, Transmission Control Protocol, T C P, et Internet Group Management Protocol, I G M P. Il cite aussi un protocole humoristique : HyperText Coffee Pot Control Protocol, H T C P C P, le protocole de pilotage des cafetières.

### Émission vs. réception

Définition : l'émission consiste à envoyer des données ; la réception consiste à en recevoir. Comme dans une conversation, on n'écoute pas quelqu'un en parlant en même temps que lui : la plupart des échanges sont des dialogues, où émission et réception alternent.

### Client vs. serveur

Premier principe fondamental : les réseaux informatiques sont de type client-serveur. Une même machine peut cependant être à la fois client et serveur. De plus, un client émet et reçoit des données, tout comme un serveur.

Second principe fondamental : le réseau relie des hôtes entre eux.

### Portée locale vs. portée globale

Selon les informations demandées, les échanges peuvent rester sur le même espace interne, dont la définition peut varier selon le contexte. Ou bien ils peuvent circuler depuis et vers le monde dit extérieur.

## Le modèle OSI : théorie

Le modèle Open Systems Interconnection, le modèle O S I, découpe la communication en sept couches. La figure de cette partie les empile, de la couche 1 en bas à la couche 7 en haut : Physique, Liaison, Réseau, Transport, Session, Présentation et Application. Les couches 1 à 4 communiquent avec leurs voisines.

### Couche 1 : Physique

Définition : la couche Physique définit les signaux et le support de communication ; elle comprend donc tout le matériel. Important : son unité de mesure est le bit, ou le symbole, et sa portée est locale.

### Couche 2 : Liaison de données

Définition : la couche Liaison de données définit l'organisation des bits de données sur la couche physique. Elle apporte principalement trois notions : le regroupement des bits en octets, éventuellement ; le marquage des trames, avec une bande d'appel, une séquence de début, une séquence de fin ; et le contrôle de cohérence. Important : son unité de mesure est la trame, et sa portée est locale.

### Couche 3 : Réseau

Définition : la couche Réseau achemine l'information, éventuellement en passant par des nœuds de transfert. Elle apporte principalement le contrôle de flux, le routage et l'adressage, en mode connecté ou non connecté. Important : son unité de mesure est le paquet, et sa portée est locale ou globale.

### Couche 4 : Transport

Définition : la couche Transport transporte l'information de l'utilisateur. Elle apporte principalement la qualité de service et le contrôle de congestion. Important : son unité de mesure est le segment, ou le datagramme, et sa portée est locale ou globale.

### Couche 5 : Session

Définition : la couche Session établit, maintient, exploite et libère une connexion. Elle apporte principalement la synchronisation, l'interruption et le redémarrage des échanges, ainsi que la remise en correspondance des sessions établies. Important : cette couche ne relève plus strictement de la communication.

### Couche 6 : Présentation

Définition : la couche Présentation décrit la syntaxe d'une communication. Elle offre par exemple des services d'encodage et de décodage, de compression et de décompression, de chiffrement et de déchiffrement.

### Couche 7 : Application

Définition : la couche Application décrit la sémantique d'une communication. C'est l'extrémité de la communication, et donc la raison d'être de toutes les couches inférieures.

Ce découpage en sept couches reste toutefois théorique. Voyons comment il s'applique en pratique.

## Le modèle OSI appliqué dans la réalité

Voici des exemples de protocoles et de technologies, rangés par couche, en partant du haut.

En couche Application : H T T P, N T P, S S H, S I P, D H C P, B G P et S N M P.

En couche Présentation : T L S, MIME, H T M L, X M L et Unicode.

En couche Session : T C P, mis entre parenthèses, D T L S, NetBIOS, R P C et SOCKS.

En couche Transport : T C P, U D P, R T P, QUIC et D C C P.

En couche Réseau : I P V quatre, I P V six, I C M P V quatre, I C M P V six, RIP, O S P F et I G M P.

En couche Liaison : G P O N, Ethernet, P P P, M P L S, le WLAN, S T P et A T M.

Et en couche Physique : les x D S L, les x Base T, E I A quatre cent quatre-vingt-cinq, N R Z, les x Q A M et O F D M.

## Encapsulation

À l'émission, chaque niveau ajoute ses propres informations autour du message reçu du niveau supérieur. Partons d'un message M. Le niveau 3 lui ajoute un en-tête, H 3. Le niveau 2 ajoute à son tour un en-tête H 2 devant, et une fin E 2 derrière. Puis le niveau 1 ajoute H 1 devant et E 1 derrière. Le message complet transmis est donc, dans l'ordre : H 1, H 2, H 3, M, E 2, E 1. À la réception, chaque niveau retire ce qu'il avait ajouté, dans l'ordre inverse, jusqu'à retrouver le message M.

L'animation de cette partie déroule exactement ces étapes : le message M, puis H 3 M, puis H 2 H 3 M E 2, puis le message complet, la transmission, et enfin la décapsulation dans l'ordre inverse.

## Autres concepts élémentaires

### Diffusion vs. commutation

Définition : la diffusion, c'est quand tous les hôtes reçoivent l'information émise par l'un d'entre eux. C'est le cas, par exemple, de la télévision hertzienne, du WiFi, d'Ethernet en bus ou du G P O N.

Définition : un répéteur est un dispositif qui réémet un signal, donc qui le rediffuse. C'est le cas d'un répéteur radio ou d'un hub Ethernet.

Définition : la commutation, c'est quand chaque hôte reçoit le trafic qui l'intéresse, lorsque c'est possible. C'est le cas d'Ethernet commuté ou de la téléphonie.

L'animation de cette partie compare les deux comportements : un hub, qui diffuse la trame sur tous ses ports, et un switch, qui commute la trame vers le seul destinataire.

### À qui le tour ?

Définition : le tour de parole dans un réseau peut se faire de trois manières. En simplex, il n'y a qu'un seul sens de communication, d'un émetteur vers un récepteur. En half-duplex, émetteur et récepteur alternent. Et en full-duplex, émission et réception sont simultanées.

### Commutation de circuits

Dans la commutation de circuits, un circuit est établi de bout en bout à travers les commutateurs : chaque communication suit son propre chemin réservé. La figure montre deux circuits établis à travers quatre commutateurs : l'un traverse les trois commutateurs du haut, l'autre passe par le premier puis descend vers le commutateur du bas.

### Commutation de paquets

Dans la commutation de paquets, les données sont découpées en paquets, et le commutateur, le switch, aiguille chaque paquet vers sa destination. Sur la figure, les paquets de la station A et ceux de la station C passent par le même switch central pour rejoindre la station D.

### Multiplexage / démultiplexage

Définition : le multiplexage, c'est le partage d'un moyen, ici de communication, entre plusieurs utilisateurs.

Plusieurs techniques existent. Le multiplexage temporel divise la ressource en fentes de taille fixe, dont une ou plusieurs sont allouées à une communication. Le multiplexage par bande passante laisse circuler des données tant que le support est libre. Et le multiplexage en fréquence exploite plusieurs fréquences sur le support ; sur chacune, on peut ensuite faire du multiplexage temporel, de l'allocation de fréquence, ou les deux.

Un exemple : les Réseaux Numériques à Intégration de Services, le R N I S, en anglais I S D N. Un accès primaire offre trente canaux de données, appelés canaux B, à soixante-quatre kilobits par seconde, et un canal de signalisation, appelé canal D, lui aussi à soixante-quatre kilobits par seconde.

### Unicast, broadcast, multicast

Définition : l'unicast est la transmission de données d'un point vers un autre, comme dans une communication pair à pair, en anglais peer-to-peer.

Définition : le broadcast est la transmission de données à tous ceux qui sont à l'écoute. C'est le cas d'un enseignant qui s'adresse à toute une salle, ou de la radio et de la télévision classiques.

Définition : le multicast est la transmission de données à certains destinataires seulement. Par exemple, une information de dernière minute, comme un changement de salle, n'est envoyée qu'à un groupe d'étudiants.

Attention : recevoir ne signifie pas forcément être concerné.

La figure de cette partie illustre les trois cas autour d'un même point de jonction : en unicast, A n'envoie qu'à D ; en broadcast, B, C, D et E reçoivent tous ; en multicast, seuls B et E reçoivent.

### Switching vs. routing

En réseau, il est essentiel de bien distinguer ces deux notions.

Définition : la commutation, en anglais switching, se fait généralement au niveau 2. Elle dépend donc du support. Le paquet I P ou la trame Ethernet ne sont pas modifiés.

Définition : le routage, en anglais routing, se fait généralement au niveau 3 ou au-dessus. Il implique une décapsulation puis une encapsulation, c'est-à-dire un changement de support, voire une modification des données, par exemple avec le NAT.

### Contrôle d'intégrité

Définition : pour contrôler l'intégrité, on ajoute une somme de contrôle aux données, afin de détecter les erreurs de transmission. Plusieurs notions sont liées à l'intégrité : le bit de parité, la somme de contrôle, la détection d'erreurs et l'autocorrection d'erreurs.

## Les organismes de normalisation

Passons en revue les principaux organismes.

L'I triple E, Institute of Electrical and Electronics Engineers. Ses missions principales sont la publication d'articles scientifiques, la promotion de l'ingénierie en électricité, en électronique et en informatique, et l'établissement de normes internationales. On lui doit par exemple les normes huit cent deux, pour les réseaux locaux, mille trois, pour POSIX, mille trois cent quatre-vingt-quatorze, pour FireWire, et mille quatre cent soixante-quatorze, pour le C T B C.

L'I E T F, Internet Engineering Task Force, une sorte de filiale de l'Internet Society. Sa mission est d'établir des standards pour un Internet ouvert. C'est un organisme informel qui fonctionne par groupes de travail : chacun y apporte ses contributions, généralement sur des listes de diffusion, et les décisions sont prises par consensus. L'I E T F publie les Request For Comments, les R F C. Parmi les R F C fondamentales, on peut citer la sept cent soixante-cinq pour F T P, la sept cent soixante-huit pour U D P, la sept cent quatre-vingt-onze pour I P, la sept cent quatre-vingt-douze pour I C M P, la huit cent vingt et un pour S M T P, la huit cent vingt-deux pour le courrier, les mille trente-quatre et mille trente-cinq pour le D N S, la deux mille quatre cent soixante pour I P V six, et la deux mille cinq cent quarante-neuf pour I P over Avian Carriers, l'I P par pigeon voyageur.

L'ANSI, American National Standards Institute, l'équivalent américain de l'Agence Française de Normalisation, l'AFNOR. Le langage C, l'ASCII, le SCSI et l'A T A ont d'abord été des normes ANSI.

L'ISO, International Organization for Standardization. Son objectif est de produire des normes internationales dans les domaines industriels et commerciaux. On lui doit par exemple les normes mille, sur les unités du système international, sept mille quatre cent quatre-vingt-dix-huit, sur le modèle réseau, neuf mille un, sur l'assurance qualité, neuf mille six cent soixante, sur le CD, neuf mille huit cent quatre-vingt-dix-neuf, sur le langage C, et vingt-sept mille, sur la sécurité de l'information.

OASIS, Organization for the Advancement of Structured Information Standards. C'est un consortium constitué de grandes entreprises et d'organisations importantes. Il a normalisé par exemple OpenDocument, SAML, A M Q P, ebXML et U B L.

Le W3C, World Wide Web Consortium. Fondé par Tim Berners-Lee, il est chargé de promouvoir la compatibilité des technologies du Web. On lui doit par exemple H T M L, X M L, C S S, P N G, S V G et SOAP.

L'U I T, en anglais I T U, International Telecommunication Union. Cette agence de l'ONU est la plus ancienne organisation chargée des télécommunications. On lui doit par exemple les normes V vingt-quatre, c'est-à-dire le R S deux cent trente-deux, V quatre-vingt-dix, le modem dit cinquante-six k, X vingt-cinq, pour les réseaux par paquets, X quatre cents, pour le courrier électronique, et X cinq cents, pour les annuaires.

Enfin le trois G P P, 3rd Generation Partnership Project. C'est une coopération internationale entre organismes de normalisation en télécommunications. Le trois G P P a notamment spécifié le G S M, la deux G, l'U M T S, la trois G, le L T E, la quatre G, et la cinq G N R.

## Les différentes topologies

### Topologie en bus

La topologie en bus est répandue dans les systèmes embarqués et les systèmes industriels. Sur la figure, cinq stations, de A à E, sont branchées sur une même ligne.

### Topologie en étoile

La topologie en étoile est répandue dans les réseaux locaux. Les cinq stations sont reliées chacune à un équipement central.

### Topologie en anneau

La topologie en anneau est parfois utilisée dans les systèmes industriels, mais tend à être remplacée par le bus. Les stations y sont reliées en boucle.

### Topologie en maille

La topologie en maille représente par exemple les interconnexions de réseaux sur Internet. Les stations y sont reliées par plusieurs liens, si bien qu'il existe plusieurs chemins entre elles.

### Topologie hiérarchique

La topologie hiérarchique représente par exemple les interconnexions d'un campus jusqu'au routeur de bordure du site. Elle a la forme d'un arbre : une station à la racine, reliée à deux stations, qui sont chacune reliées à deux autres.

### Topologie linéaire

La topologie linéaire est utilisée pour des réseaux de proche en proche : les stations sont alignées, chacune reliée à sa voisine.

### Topologies hybrides

Les topologies hybrides associent plusieurs techniques, par exemple un LAN Ethernet et un réseau WiFi. La figure montre un bus portant les stations A à E, prolongé par une étoile centrée sur la station F, qui relie G, H et I.

### Topologie physique vs. logique

Attention ! La topologie physique ne représente pas forcément la topologie logique. Trois exemples. Un réseau peut être hiérarchique physiquement, mais en bus du point de vue logique, à cause d'Ethernet. Un anneau TokenRing peut être physiquement en étoile autour d'un concentrateur. Et un bus Ethernet peut être physiquement en étoile autour d'un commutateur.

## Classification par taille

Les réseaux se répartissent en catégories communément admises. De la plus petite à la plus grande : PAN et BAN, puis LAN et WLAN, puis CAN, MAN et RAN, puis WAN et WWAN, et enfin Internet.

Définition : les PAN, Personal Area Networks, sont des réseaux de proximité, d'un rayon de dix mètres en général. Ils peuvent être filaires : U S B, Thunderbolt, Firewire, R S quatre cent quatre-vingt-cinq, CAN, MODBUS. Ou sans fil, on parle alors de WPAN : Bluetooth, ZigBee, LiFi.

Définition : les LAN, Local Area Networks, sont les réseaux locaux domestiques et d'entreprise. Ils s'étendent généralement à l'échelle d'un bâtiment : une maison ou un appartement, un bâtiment d'entreprise ou un groupe de bâtiments voisins, ou encore des plateaux modulaires d'entreprise, par exemple dans les tours de la Défense. Ils relient des équipements locaux, comme les ordinateurs et les imprimantes, et reposent généralement sur les normes I triple E huit cent deux point trois et, ou, huit cent deux point onze.

Définition : les CAN et les MAN, Campus et Metropolitan Area Networks, sont des réseaux à l'échelle d'une métropole ou d'un campus universitaire. Un MAN relie plusieurs LAN et peut donner accès à un ou plusieurs WAN. Il laisse une certaine autonomie à chaque LAN : sinon, ce ne serait qu'un gros LAN.

Définition : les WAN, Wide Area Networks, sont des réseaux étendus au travers d'un pays, voire d'un continent.

Attention : le WAN n'est pas encore tout à fait Internet. Il reste à l'échelle d'une organisation, par exemple un fournisseur d'accès à Internet.

Définition : l'Internet est la fédération des réseaux de toutes échelles, s'ils sont reliés.

## Fiche récapitulative

À retenir.

Le modèle O S I, de la couche 1 à la couche 7 : Physique, Liaison, Réseau, Transport, Session, Présentation, Application.

Les unités de mesure : le bit ou le symbole pour la couche Physique, la trame pour la Liaison, le paquet pour le Réseau, le segment ou le datagramme pour le Transport.

La portée : locale pour la Physique et la Liaison ; locale ou globale pour le Réseau et le Transport.

Le tour de parole : simplex, un seul sens ; half-duplex, en alternance ; full-duplex, simultané.

Les destinataires : unicast, un seul ; broadcast, tous ; multicast, certains.

Switching ou routing : le switching se fait au niveau 2, sans modifier la trame ; le routing se fait au niveau 3 ou plus, avec décapsulation puis encapsulation.

Et les tailles de réseau, de la plus petite à la plus grande : PAN et BAN, LAN et WLAN, CAN, MAN et RAN, WAN et WWAN, et enfin Internet.
