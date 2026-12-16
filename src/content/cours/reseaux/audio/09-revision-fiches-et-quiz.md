---
source: 1a35ac934d23fb820cec270ac56e3f2acee86e6d
---

## Comment réviser avec ce chapitre

Chaque section de ce chapitre reprend une notion, ou un groupe de notions, de la liste à savoir pour l'évaluation. On y trouve une fiche à retenir, les pièges classiques, puis, à l'écran, un quiz auto-corrigé. Cette version audio reprend les fiches et les pièges ; les quiz se font sur la page. Le chapitre suivant, Révision : entraînement, rassemble les outils transversaux : liste à cocher, flashcards, calculs de sous-réseau, remise en ordre des échanges et examen blanc.

La méthode conseillée : écoutez la fiche, puis redites-la de mémoire, les yeux fermés, avant de faire le quiz. Une notion n'est acquise que si vous savez la réexpliquer sans regarder ; vous pouvez alors la cocher dans la liste d'auto-évaluation.

## Le modèle OSI et l'encapsulation

À retenir : le modèle O S I découpe la communication en sept couches. Pour les quatre premières, les plus importantes, il faut connaître l'unité de mesure, qu'on appelle aussi P D U, Protocol Data Unit.

Reprenons-les de haut en bas. La couche 7, Application, avec par exemple H T T P, S S H, D H C P et D N S. La couche 6, Présentation, avec T L S, MIME et Unicode. La couche 5, Session, avec NetBIOS et R P C. Pour ces trois couches, ni unité ni portée à retenir.

La couche 4, Transport : son unité est le segment, ou le datagramme, sa portée est locale ou globale, et ses exemples sont T C P et U D P. La couche 3, Réseau : son unité est le paquet, sa portée locale ou globale, avec I P V quatre, I P V six et I C M P. La couche 2, Liaison : son unité est la trame, sa portée locale, avec Ethernet et le Wi-Fi. Et la couche 1, Physique : son unité est le bit, ou le symbole, sa portée locale ; on y trouve le câble, la fibre et le codage N R Z.

Pour retenir l'ordre de 1 à 7, un moyen mnémotechnique : Pour Le Réseau, Tout Se Passe Automatiquement. Physique, Liaison, Réseau, Transport, Session, Présentation, Application. Et on parle de segment pour T C P, de datagramme pour U D P.

Définition, l'encapsulation : à l'émission, chaque couche ajoute ses propres informations, un en-tête, parfois un en-queue, autour des données reçues de la couche supérieure. À la réception, chaque couche retire ce que son homologue avait ajouté : c'est la décapsulation, dans l'ordre inverse.

Concrètement, une requête Web devient un segment T C P, en-tête T C P plus données. Ce segment est placé dans un paquet I P, en-tête I P plus segment. Le paquet est lui-même placé dans une trame Ethernet, en-tête Ethernet, plus paquet, plus F C S. Et la trame est transmise en bits sur le câble. L'animation de cette partie montre l'encapsulation puis la décapsulation d'un message.

Pièges. Ne pas confondre trame, en couche 2, et paquet, en couche 3 : un switch commute des trames, un routeur route des paquets. Et l'en-tête de la couche la plus basse est ajouté en dernier : il est donc à l'extérieur, et c'est lui qu'on retire en premier à la réception.

## Modes de transmission

### Simplex, half-duplex, full-duplex

En simplex, la communication se fait dans un seul sens, de l'émetteur vers le récepteur : c'est le cas de la radio F M, de la télévision hertzienne, ou d'une fibre simplex.

En half-duplex, elle se fait dans les deux sens, mais chacun son tour : c'est le talkie-walkie, ou l'Ethernet sur hub, en 10 Base T.

En full-duplex, émission et réception sont simultanées : c'est le téléphone, ou l'Ethernet commuté, sur switch.

La figure de cette partie représente ces trois tours de parole entre deux stations A et B : une seule flèche de A vers B en simplex ; une flèche dans chaque sens, l'une après l'autre, en half-duplex ; deux flèches simultanées, en sens opposés, en full-duplex.

### Les méthodes de multiplexage

Définition : le multiplexage, c'est le partage d'un moyen de communication entre plusieurs utilisateurs. Le démultiplexage consiste à retrouver chaque communication à l'arrivée.

Il existe trois méthodes. Le multiplexage temporel divise la ressource en fentes de temps de taille fixe ; une ou plusieurs fentes sont allouées à chaque communication. Exemple : le R N I S, avec trente canaux B à soixante-quatre kilobits par seconde, et un canal D de signalisation. Le multiplexage fréquentiel exploite plusieurs fréquences sur le support, et sur chacune, on peut à nouveau faire du multiplexage temporel : ce sont les canaux radio, ou les canaux Wi-Fi. Enfin, le multiplexage par bande passante laisse circuler des données tant que le support est libre ; aucun créneau n'est réservé.

On retrouve la même idée plus haut dans la pile : les ports T C P et U D P multiplexent plusieurs communications sur un même hôte.

### Unicast, broadcast, multicast

L'unicast vise un seul destinataire : par exemple une connexion S S H, ou une réponse A R P.

Le broadcast vise tous ceux qui écoutent : par exemple la requête A R P, envoyée à l'adresse MAC F F partout, le DHCPDISCOVER, ou l'adresse deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq.

Le multicast vise un groupe d'abonnés : par exemple l'I P T V, les adresses I P V quatre de deux cent vingt-quatre point zéro point zéro point zéro à deux cent trente-neuf point deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq, ou la plage I P V six F F zéro zéro slash huit.

Pièges. Recevoir ne signifie pas être concerné : sur un hub ou en Wi-Fi, tout le monde reçoit, mais seul le destinataire traite la trame. Et, en complément du cours, il n'y a pas de broadcast en I P V six : il est remplacé par du multicast, avec F F zéro deux deux-points deux-points un, tous les systèmes du lien.

## Topologies et tailles de réseau

Définition, la topologie en bus : toutes les stations sont branchées sur un même câble. Elle est répandue dans les systèmes embarqués et industriels, et c'était celle de l'Ethernet sur câble coaxial, le 10 Base 5 et le 10 Base 2.

Définition, la topologie en étoile : chaque station est reliée à un équipement central, hub ou switch. C'est la topologie des réseaux locaux actuels.

Comparons les deux. Pour le câblage, le bus utilise un câble commun, avec des tés et des bouchons, alors que l'étoile utilise un câble par station vers le centre. Pour ajouter une station, il faut ouvrir le bus, alors qu'en étoile on branche simplement un câble de plus. Côté point faible, une coupure du bus perturbe tout le segment, alors qu'en étoile c'est la panne de l'équipement central qui coupe tout. Enfin, le bus sert dans l'embarqué, l'industriel et l'ancien Ethernet ; l'étoile, dans les réseaux locaux, en Ethernet sur paire torsadée.

Attention : topologie physique et topologie logique sont différentes. Un réseau Ethernet sur switch est physiquement en étoile, mais il garde une logique de bus au niveau liaison, la couche 2.

### PAN et LAN

Le PAN, Personal Area Network, est un réseau de proximité, d'un rayon de dix mètres environ, filaire, comme l'U S B ou Thunderbolt, ou sans fil, comme Bluetooth ou ZigBee.

Le LAN, Local Area Network, est le réseau d'un bâtiment, maison ou entreprise. Il repose sur l'I triple E huit cent deux point trois, l'Ethernet sur cuivre ou sur fibre, et, ou, sur l'I triple E huit cent deux point onze, le Wi-Fi ; on parle alors de WLAN.

Viennent ensuite, par taille croissante : le CAN et le MAN, à l'échelle d'un campus ou d'une métropole ; le WAN, à l'échelle d'un pays ou d'un continent ; et enfin Internet, la fédération de tous les réseaux reliés.

Remarque sur Ethernet et le Wi-Fi : le Wi-Fi fait transiter des trames Ethernet par radio. Les deux normes partagent la même logique de couche 2, mais avec un accès au support différent : C S M A slash C D pour l'un, C S M A slash C A pour l'autre.

## Ethernet, CSMA, ARP et VLAN

### CSMA et détection de collision (principes)

Principe du C S M A, Carrier Sense Multiple Access : toutes les stations partagent le même média. Avant d'émettre, une station écoute. S'il y a du signal dans le câble, il y a une porteuse : quelqu'un parle, il faut attendre. Si le support est libre, elle émet.

Principe de la détection de collision, le C S M A slash C D : deux stations peuvent malgré tout commencer à émettre en même temps. La station qui émet écoute aussi ce qu'elle émet ; si le signal ne correspond pas, il y a collision, et elle émet un signal de bourrage pour que toutes les stations la détectent. En complément du cours : chacune réessaie ensuite après un délai aléatoire.

Les trois variantes à connaître. Le C S M A slash C D détecte la collision : c'est l'Ethernet filaire, huit cent deux point trois. Le C S M A slash C A évite la collision, avec des trames acquittées : c'est le Wi-Fi, huit cent deux point onze. Et le C S M A slash C R résout la collision par priorité : c'est le bus CAN.

### La trame Ethernet et le switch

La trame Ethernet commence par l'adresse de destination, puis l'adresse source. Dans l'ordre : le préambule, sept octets ; le délimiteur de début, S F D, un octet ; la destination, six octets ; la source, six octets ; le type ou la taille, deux octets ; les données, de quarante-six à mille cinq cents octets ; et la F C S, quatre octets, le C R C.

Cet ordre sert le switch : en lisant d'abord la destination, il sait vers quel port envoyer la trame dès les premiers octets. Le switch met les trames en mémoire, lit l'adresse MAC de destination, et n'envoie la trame que sur le port concerné, ce qui élimine les collisions. En complément : il apprend quel port mène à quelle station en lisant l'adresse source des trames qu'il reçoit. L'animation de cette partie compare un hub, qui diffuse, et un switch, qui commute.

### ARP

Définition : A R P, Address Resolution Protocol, permet de demander l'adresse MAC d'une station dont on connaît l'adresse I P V quatre. La demande part en broadcast Ethernet, vers l'adresse F F partout : quelle adresse MAC possède cette adresse I P ? La station concernée répond en unicast.

En I P V six, A R P disparaît : il est remplacé par N D P, qu'on revoit plus loin.

### VLAN : trunk et tag

Définition : le VLAN, normalisé par l'I triple E huit cent deux point un Q, est un réseau local virtuel. Il permet de faire passer plusieurs réseaux sur le même matériel sans les mélanger : on insère dans chaque trame un numéro de réseau, le tag. Ce tag fait quatre octets, placés juste après les adresses : le T P I D, qui vaut huit mille cent hexa, puis le T C I, qui contient le numéro de VLAN, de un à quatre mille quatre-vingt-quatorze.

À retenir : un lien trunk transporte plusieurs VLAN. Dans un trunk, on fait circuler des tags, et chaque trame indique ainsi à quel VLAN elle appartient.

La figure de cette partie montre deux switches reliés par un trunk. Sur le premier switch, le PC A est dans le VLAN dix et le PC B dans le VLAN vingt ; sur le second, le PC C est dans le VLAN dix et le PC D dans le VLAN vingt. Entre les deux switches, le trunk transporte des trames étiquetées tag dix et tag vingt.

Côté stations, chaque port du switch appartient à un seul VLAN, et les trames y circulent sans tag ; on parle de port d'accès, c'est un complément de vocabulaire. Le tag est ajouté à l'entrée du trunk, et retiré à la sortie. Deux VLAN différents sont deux réseaux distincts : pour passer de l'un à l'autre, il faut un routeur. C'est l'objet du TP sur les VLAN.

Pièges. A R P ne sert qu'à trouver une adresse MAC ; trouver une adresse I P à partir d'un nom, c'est le rôle du D N S. Et le tag VLAN n'est pas dans l'en-tête I P : c'est un ajout à la trame, en couche 2, et la F C S est recalculée.

## IPv4, adressage, masques et routage

À retenir : une adresse I P V quatre tient sur trente-deux bits, soit quatre octets notés en décimal, de zéro à deux cent cinquante-cinq. Une adresse I P V six tient sur cent vingt-huit bits.

### Masque et notation CIDR

Le masque comporte des bits à un, pour la partie réseau, suivis de bits à zéro, pour la partie hôte. La notation CIDR slash n indique le nombre de bits à un.

Le numéro de réseau, c'est l'adresse ET le masque. L'adresse de diffusion, c'est le réseau avec tous les bits d'hôte à un. Et, en complément du cours, le nombre d'adresses d'hôtes utilisables vaut deux puissance trente-deux moins n, moins deux : on retire le numéro de réseau et la diffusion.

Le tableau de cette partie donne, pour les préfixes courants, le masque, le nombre d'adresses et le nombre d'hôtes. Chaque bit de plus dans le préfixe divise le nombre d'adresses par deux. Les valeurs clés : en slash vingt-quatre, masque deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point zéro, deux cent cinquante-six adresses et deux cent cinquante-quatre hôtes. En slash vingt-six, masque deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point cent quatre-vingt-douze, soixante-quatre adresses et soixante-deux hôtes. Et en slash trente, masque terminé par deux cent cinquante-deux, quatre adresses et seulement deux hôtes. À l'autre bout, un slash seize compte soixante-cinq mille cinq cent trente-six adresses, et un slash huit plus de seize millions.

Un exemple : cent quatre-vingt-douze point cent soixante-huit point un point cent trente, slash vingt-six. Le masque slash vingt-six vaut deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point cent quatre-vingt-douze. Tout se joue dans le dernier octet. Cent trente s'écrit un zéro zéro zéro, zéro zéro un zéro ; cent quatre-vingt-douze s'écrit un un zéro zéro, zéro zéro zéro zéro. Le ET logique garde seulement le premier bit : on obtient cent vingt-huit, donc le réseau est cent quatre-vingt-douze point cent soixante-huit point un point cent vingt-huit. Pour la diffusion, on met à un les six bits d'hôte : on obtient cent quatre-vingt-onze, donc la diffusion est cent quatre-vingt-douze point cent soixante-huit point un point cent quatre-vingt-onze. Les hôtes vont de point cent vingt-neuf à point cent quatre-vingt-dix, soit deux puissance six moins deux, soixante-deux adresses.

L'animation de cette partie refait ce calcul en binaire, et le chapitre d'entraînement propose d'autres adresses tirées au hasard.

### Adresses techniques

Zéro point zéro point zéro point zéro slash zéro est l'adresse indéfinie, et, comme route, la route par défaut. Deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq est le broadcast général. Dans un réseau en slash vingt-quatre, l'adresse qui se termine par deux cent cinquante-cinq est le broadcast limité à ce réseau. Cent vingt-sept point zéro point zéro point zéro slash huit est la boucle locale, le loopback, par exemple cent vingt-sept point zéro point zéro point un. Les plages privées sont dix point zéro point zéro point zéro slash huit, cent soixante-douze point seize point zéro point zéro slash douze, et cent quatre-vingt-douze point cent soixante-huit point zéro point zéro slash seize. Cent soixante-neuf point deux cent cinquante-quatre point zéro point zéro slash seize, c'est APIPA, l'adresse automatique prise faute de D H C P. Et de deux cent vingt-quatre à deux cent trente-neuf pour le premier octet, c'est le multicast, l'ancienne classe D.

### Passerelle par défaut

Définition : la passerelle par défaut est le routeur auquel un hôte envoie les paquets destinés à un réseau pour lequel il n'a aucune route plus précise. C'est la route zéro point zéro point zéro point zéro slash zéro, qui s'écrit par exemple default via cent quatre-vingt-douze point cent soixante-huit point un point un. Son masque est le moins précis possible : elle n'est donc choisie qu'en dernier recours.

Quand plusieurs routes conviennent, celle dont le masque est le plus précis l'emporte. En complément : la passerelle doit se trouver dans le même réseau que l'hôte, puisqu'on la joint directement sur le lien.

### MTU

Définition : la MTU, Maximum Transmission Unit, est le nombre maximal d'octets qu'on peut transférer dans un paquet sans devoir le fragmenter. Valeurs courantes : mille cinq cents octets pour Ethernet, mille quatre cent quatre-vingt-douze en P P P o E, environ mille quatre cent vingt avec IPSec. En I P V six, la MTU minimale est de mille deux cent quatre-vingts octets.

Pièges. La plage privée cent soixante-douze point seize slash douze va de cent soixante-douze point seize à cent soixante-douze point trente et un : cent soixante-douze point trente-deux point zéro point un est donc une adresse publique. Zéro point zéro point zéro point zéro, l'indéfinie, n'est pas deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq, le broadcast. Et un tunnel, VPN ou P P P o E, réduit la MTU, car il ajoute ses propres en-têtes.

## IPv6, les plages à connaître

Une adresse I P V six compte huit blocs de seize bits en hexadécimal. On l'abrège en supprimant les zéros de tête de chaque bloc, et en remplaçant une seule fois une suite de blocs nuls par deux deux-points. Par exemple, l'adresse qui commence par deux mille un, zéro D B huit, suivie de cinq blocs nuls et d'un dernier bloc qui vaut un, devient deux mille un deux-points D B huit deux-points deux-points un.

Voici les plages à connaître, avec leur équivalent I P V quatre.

F E quatre-vingts slash dix, ce sont les adresses Link-Local, l'équivalent de cent soixante-neuf point deux cent cinquante-quatre. Elles sont indispensables, non routables, et présentes sur chaque interface.

F C zéro zéro slash sept, dont F D zéro zéro slash huit, ce sont les adresses Unique-Local, l'équivalent des plages privées dix, cent soixante-douze point seize et cent quatre-vingt-douze point cent soixante-huit. Elles sont routables en interne.

Deux mille slash trois, ce sont les adresses Global-Unicast, les adresses publiques d'Internet.

Deux-points deux-points slash cent vingt-huit est l'adresse indéfinie, que des zéros, l'équivalent de zéro point zéro point zéro point zéro.

Deux-points deux-points un slash cent vingt-huit est le bouclage, l'équivalent de cent vingt-sept point zéro point zéro point un.

Et F F zéro zéro slash huit, c'est le multicast, l'équivalent de deux cent vingt-quatre point zéro point zéro point zéro slash quatre ; avec F F zéro deux deux-points deux-points un pour tous les systèmes, et F F zéro deux deux-points deux-points deux pour les routeurs.

Pour reconnaître une adresse d'un coup d'œil : si elle commence par F E huit, c'est une adresse de lien local ; par F D ou F C, une adresse locale, privée ; par deux ou trois, une adresse publique ; par F F, une adresse de multicast.

Pièges. Deux-points deux-points slash cent vingt-huit est l'adresse indéfinie, deux-points deux-points un slash cent vingt-huit le bouclage, mais deux-points deux-points slash zéro désigne toutes les adresses : c'est la route par défaut. Une station I P V six a plusieurs adresses, au minimum sa Link-Local. Et en I P V six, les routeurs ne fragmentent plus : la source découvre la MTU du chemin, avec P M T U d.

## TCP et UDP

Comparons T C P et U D P point par point.

La connexion : T C P est connecté, avec état ; U D P est non connecté, sans état.

La délivrance : T C P la garantit, ou signale l'échec ; U D P n'offre aucune garantie, des pertes sont possibles.

L'ordre : T C P remet les données dans l'ordre et supprime les doublons ; U D P ne garantit aucun ordre.

Le coût : T C P demande une poignée de main et des acquittements ; U D P est très léger.

L'unité : le segment pour T C P, le datagramme pour U D P.

Les usages : T C P pour les fichiers, le Web, S S H ; U D P pour les VPN, le D N S, les appels vocaux et la télévision.

À retenir : U D P accepte de perdre des données ; T C P livre les données dans l'ordre. U D P convient quand une donnée en retard ne sert plus, comme la voix ou la vidéo en direct, ou quand l'échange est court, comme pour le D N S. Il convient aussi aux tunnels VPN, qui laissent les couches supérieures gérer leurs propres connexions.

### Ouverture et fermeture d'une connexion TCP

L'ouverture se fait par une poignée de main en trois temps : le client envoie un SYN au serveur, le serveur répond SYN plus ACK, et le client confirme par un ACK. La fermeture : FIN, puis FIN plus ACK, puis ACK. Et une connexion vers un port fermé : SYN, et la réponse est un RST. Les deux animations de cette partie déroulent l'ouverture et la fermeture.

Pièges. Le numéro d'acquittement est celui du prochain octet attendu : après avoir reçu les octets deux cent cinquante-sept à cinq cent douze, on répond ACK cinq cent treize. Et ne confondez pas l'ouverture T C P, SYN, SYN plus ACK, ACK, avec l'échange D H C P, DISCOVER, OFFER, REQUEST, ACK.

## ICMP, DHCP, NDP et SLAAC

### ICMPv4, ICMPv6 et ping

Définition : I C M P est un protocole technique de la famille I P, qui sert aux messages de diagnostic et au signalement d'erreurs. Il existe en deux versions : I C M P V quatre et I C M P V six.

Les types I C M P V quatre à connaître. Type huit, Echo Request : c'est ce qu'envoie ping. Type zéro, Echo Reply : la réponse au ping. Type onze, Time Exceeded : le T T L est arrivé à zéro ; c'est la base de traceroute. Et type trois, Destination Unreachable : le réseau, l'hôte ou le port est inaccessible. L'animation de cette partie montre l'échange du ping : un echo-request, puis un echo-reply.

I C M P V six a été remanié. En plus du diagnostic, le ping existe toujours, avec, en complément, Echo Request de type cent vingt-huit et Echo Reply de type cent vingt-neuf. Mais il porte aussi la découverte des voisins, N D P ; l'abonnement multicast, M L D, qui remplace I G M P ; l'autoconfiguration, SLAAC ; et le message Packet Too Big, pour P M T U d. En complément : bloquer I C M P V six casse donc I P V six, alors que bloquer I C M P V quatre a peu de conséquences.

### DHCP

Définition : D H C P alloue dynamiquement une adresse I P, et fournit à un hôte, qui ne connaît encore rien du réseau, sa configuration : le masque, le routeur par défaut, les serveurs D N S, et d'autres informations.

L'acquisition suit quatre messages, à retenir sous le nom DORA. D, DHCPDISCOVER : le client s'adresse à tous, en broadcast, pour demander s'il y a un serveur D H C P. O, DHCPOFFER : le serveur propose une adresse au client. R, DHCPREQUEST : le client réserve l'adresse proposée. Et A, DHCPACK : le serveur confirme, et donne les informations supplémentaires. L'animation de cette partie déroule cet échange.

Un relais D H C P capte les broadcasts d'un segment et les transmet en unicast à un serveur situé ailleurs. Et en I P V six avec état, l'échange devient SOLICIT, ADVERTISE, REQUEST, REPLY.

### NDP remplace ARP

Définition : en I P V six, N D P, Neighbor Discovery Protocol, remplace A R P. La découverte des voisins passe par des messages I C M P V six envoyés en multicast, et non plus en broadcast.

Quatre types sont à connaître. Cent trente-trois, Router Solicitation, R S : l'hôte cherche les routeurs du lien. Cent trente-quatre, Router Advertisement, R A : le routeur annonce le ou les préfixes et les routes. Cent trente-cinq, Neighbor Solicitation, N S : qui a cette adresse I P V six ? C'est l'équivalent de la requête A R P. Et cent trente-six, Neighbor Advertisement, N A : la réponse du voisin.

Définition : DAD, Duplicate Address Detection, est le mécanisme qui vérifie qu'une adresse I P V six n'est pas déjà utilisée sur le réseau, avant de l'adopter. Pour l'évaluation, il suffit de connaître son existence.

### SLAAC, RS et RA

SLAAC, State-Less Address Auto-Configuration. Au démarrage, un hôte I P V six suit cinq étapes. Un : il prend une adresse Link-Local et lance DAD dessus. Deux : il émet un Router Solicitation, R S. Trois : le routeur répond par un Router Advertisement, R A. Quatre : grâce au R A, l'hôte connaît le préfixe du réseau, et choisit lui-même son numéro d'hôte. Cinq : il ajoute les routes indiquées dans le R A, dont la passerelle.

La différence essentielle avec D H C P : avec SLAAC, aucun serveur ne distribue d'adresses. Le routeur annonce le préfixe, et l'hôte construit son adresse lui-même ; c'est pour cela qu'on dit sans état. En complément : les routeurs envoient aussi des R A régulièrement, sans attendre de R S.

Pièges. Le R S vient de l'hôte, solicitation veut dire demande ; le R A vient du routeur, advertisement veut dire annonce. Et ping n'utilise ni T C P ni U D P : il repose directement sur I C M P.

## DNS

### Une structure hiérarchique

Le D N S est une arborescence. La racine, notée point, est en haut. Puis viennent les domaines de premier niveau, les T L D, comme fr, com ou org. Puis les domaines de second niveau, comme free point fr, qui contiennent autant de sous-domaines que nécessaire, comme w w w point free point fr. Chaque niveau délègue l'autorité au niveau suivant.

Le client interroge son résolveur, qui remonte depuis la racine. La racine le renvoie vers l'autorité de point fr, qui le renvoie vers l'autorité de free point fr, qui donne la réponse définitive. Le résolveur la transmet au client, et la garde en cache. L'animation de cette partie déroule cette requête pour w w w point free point fr.

### Les trois enregistrements de base

L'enregistrement A associe un nom à une adresse I P V quatre : par exemple w w w point example point org vers cent quatre-vingt-douze point zéro point deux point dix. L'enregistrement quatre A associe un nom à une adresse I P V six : le même nom vers deux mille un deux-points D B huit deux-points deux-points dix. Et l'enregistrement P T R fait l'inverse, d'une adresse vers un nom : c'est la résolution inverse, par exemple de cent quatre-vingt-douze point zéro point deux point dix vers w w w point example point org.

Pour retenir quatre A : une adresse I P V six est quatre fois plus longue qu'une adresse I P V quatre, cent vingt-huit bits contre trente-deux. Les zones de résolution inverse se trouvent sous le T L D spécial point arpa ; en complément, in-addr point arpa pour I P V quatre, et ip6 point arpa pour I P V six.

### systemd-resolved

Définition : systemd-resolved est le client D N S de systemd, sous Linux. Il agrège les différentes sources de noms, émule un résolveur local, fait du cache et de la vérification de signatures, et remplace slash etc slash resolv point conf par un lien symbolique. On l'interroge et on le pilote avec la commande resolvectl.

Un exemple de configuration simple, dans le fichier resolved point conf : dans la section Resolve, on indique le serveur D N S, cent quatre-vingt-douze point cent soixante-huit point un point deux cent cinquante-quatre, on active le cache, on active le résolveur local, le stub listener, et on demande la lecture du fichier hosts.

Pièges. Le D N S traduit des noms en adresses ; A R P traduit des adresses I P en adresses MAC. Point local est réservé à Zeroconf, le m D N S : il ne faut pas l'utiliser pour un réseau interne ; point lan est courant, mais non officiel. Et le D N S utilise le port cinquante-trois, en U D P pour les requêtes courantes.

## Fiche récapitulative

L'essentiel pour l'évaluation.

Le modèle O S I, de 1 à 7 : Physique, Liaison, Réseau, Transport, Session, Présentation, Application.

Les unités des couches 1 à 4 : le bit ou le symbole, la trame, le paquet, et le segment pour T C P ou le datagramme pour U D P.

L'encapsulation : chaque couche ajoute son en-tête à l'émission, et le retire à la réception, dans l'ordre inverse.

Le tour de parole : simplex, un sens ; half-duplex, en alternance ; full-duplex, simultané.

Le multiplexage : temporel, fréquentiel, ou par bande passante.

Les destinataires : unicast, un seul ; broadcast, tous ; multicast, un groupe.

Les topologies : le bus, un câble commun ; l'étoile, un équipement central. Un PAN fait environ dix mètres, et un LAN repose sur le huit cent deux point trois et le huit cent deux point onze.

Le C S M A slash C D : écouter la porteuse avant d'émettre, écouter en émettant, et en cas de collision, émettre un bourrage.

La trame Ethernet : la destination puis la source, six octets chacune ; des données de quarante-six à mille cinq cents octets ; et la F C S.

A R P et VLAN : A R P demande la MAC en broadcast, vers F F partout ; et dans un trunk circulent des tags huit cent deux point un Q.

I P : trente-deux bits en I P V quatre, cent vingt-huit en I P V six ; slash n signifie n bits à un ; le réseau, c'est l'adresse ET le masque.

Les adresses I P V quatre : zéro point zéro point zéro point zéro, l'indéfinie ; deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq, le broadcast ; cent vingt-sept slash huit, le loopback ; et les privées, dix slash huit, cent soixante-douze point seize slash douze, cent quatre-vingt-douze point cent soixante-huit slash seize.

Les adresses I P V six : F E quatre-vingts slash dix, Link-Local ; F C zéro zéro slash sept, Unique-Local ; deux mille slash trois, Global-Unicast ; deux-points deux-points slash cent vingt-huit, l'indéfinie ; deux-points deux-points un slash cent vingt-huit, le bouclage ; F F zéro zéro slash huit, le multicast.

Routage et MTU : la passerelle par défaut, c'est la route zéro point zéro point zéro point zéro slash zéro ; la MTU d'Ethernet est de mille cinq cents octets, et le minimum en I P V six est de mille deux cent quatre-vingts.

T C P et U D P : T C P garantit l'ordre et la fiabilité ; U D P accepte les pertes, pour les VPN, le D N S, la voix et la télévision.

La connexion T C P : SYN, SYN plus ACK, ACK à l'ouverture ; FIN, FIN plus ACK, ACK à la fermeture.

I C M P et D H C P : le ping, c'est Echo Request, type huit, puis Echo Reply, type zéro ; et DORA, c'est DISCOVER, OFFER, REQUEST, ACK.

L'autoconfiguration en I P V six : N D P remplace A R P ; DAD vérifie si l'adresse est déjà prise ; et SLAAC enchaîne le R S de l'hôte et le R A du routeur, qui donne le préfixe.

Et le D N S : une arborescence qui part du point ; les enregistrements A pour l'I P V quatre, quatre A pour l'I P V six, P T R pour l'inverse ; et systemd-resolved comme client sous Linux.
