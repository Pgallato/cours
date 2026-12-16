---
source: 081c653ab7281e5f1b0755c55259670c49069822
---

## Le protocole ICMP appliqué à IPv4 (ICMPv4)

Définition : I C M P, Internet Control Message Protocol, est un protocole technique de la famille I P. Il sert à échanger des messages de diagnostic et à signaler certaines erreurs.

Les messages les plus utilisés sont Echo Request, Echo Reply, Destination Unreachable, du moins certaines de ses variantes, et Time Exceeded.

### Messages ICMPv4

I C M P utilise des types de messages, sur huit bits, eux-mêmes répartis en codes, sur huit bits également.

Remarque sur l'obsolescence : de nombreux codes ont été créés sans jamais être utilisés, et d'autres ont été abandonnés. C'est pourquoi bloquer I C M P V quatre a finalement peu de conséquences.

Voici les messages à connaître. Type huit, code zéro : Echo Request, la demande d'écho. Type zéro, code zéro : Echo Reply, la réponse à l'écho.

Le type onze signale un dépassement de temps. Code zéro : Time To Live Exceeded, trop de routeurs ont été franchis. Code un : Fragment Reassembly Time Exceeded, un fragment a expiré avant le réassemblage.

Le type trois signale une destination inatteignable. Code zéro : le réseau est inatteignable. Code un : l'hôte est introuvable. Code trois : le port est inatteignable. Code quatre : Fragmentation Required and DF Set, la fragmentation est nécessaire mais impossible, car le paquet interdit d'être fragmenté.

Enfin, type cinq, code zéro : Redirect Datagram to the Host, le routeur signale qu'il n'est pas concerné, et qu'il faut passer par un autre.

### Utilitaire ping

Principe : ping émet des messages I C M P Echo Request, et écoute les messages I C M P Echo Reply.

On peut notamment lui préciser l'adresse de destination, l'interface de sortie, l'adresse source, ainsi que le délai et l'intervalle entre les envois. L'animation de cette partie montre l'échange : la source envoie un echo-request, la destination répond par un echo-reply.

Attention : beaucoup de pare-feu bloquent tout ou partie d'I C M P, notamment les messages d'écho.

### Utilitaire traceroute

Principe : traceroute exploite les messages I C M P en augmentant progressivement le temps à vivre sur le réseau, le T T L, des paquets envoyés.

Chaque routeur décrémente le champ T T L de un. Lorsqu'il atteint zéro, le routeur émet un message I C M P Time Exceeded, que traceroute interprète.

L'animation de cette partie raconte le déroulement. Premier essai : traceroute envoie un Echo Request avec un T T L de un. Le premier routeur, R 1, le fait tomber à zéro et répond Time Exceeded : on connaît le premier saut. Deuxième essai, avec un T T L de deux : R 1 transmet le paquet avec un T T L de un, et c'est le deuxième routeur, R 2, qui répond Time Exceeded, réponse relayée par R 1. On connaît le deuxième saut. Et ainsi de suite, jusqu'à atteindre la destination.

## Le protocole IGMP

Définition : I G M P, Internet Group Management Protocol, sert à l'établissement de flux multicast sur un réseau local.

Il sert à s'abonner à des flux multicast et à s'en désabonner. On l'utilise pour le multicast de flux multimédias, notamment l'I P T V, et pour le multicast technique, dont celui des protocoles de routage dynamique.

### IGMP Snooping

Définition : le snooping, ici appliqué à I G M P, permet à un switch administrable de relayer certains trafics en interprétant certains protocoles.

Dans le cas d'un flux multicast, c'est le switch qui duplique le trafic, s'il en est capable, et uniquement vers les ports qui se sont abonnés. Il peut aussi filtrer les requêtes abusives.

## Le protocole DHCP appliqué à IPv4 (DHCPv4)

Définition : D H C P, Dynamic Host Configuration Protocol, alloue dynamiquement des adresses I P, et fournit à un hôte, qui ne connaît encore rien du réseau, les informations de configuration souhaitées. D H C P a été conçu dès l'origine pour être étendu : chaque information est contenue dans un champ dit d'extension.

### Acquisition d'une adresse via DHCP

L'acquisition se fait en quatre messages. Le client cherche un serveur : DHCPDISCOVER. Le serveur lui fait une proposition : DHCPOFFER. Le client demande à réserver l'adresse proposée : DHCPREQUEST. Et le serveur confirme : DHCPACK. L'animation de cette partie déroule cet échange.

### Les principaux messages DHCP

Les messages D H C P sont numérotés. Un, DHCPDISCOVER : un client recherche un serveur. Deux, DHCPOFFER : la réponse d'un serveur à la requête initiale. Trois, DHCPREQUEST : la réservation d'une adresse. Quatre, DHCPDECLINE : le client refuse l'adresse, par exemple parce qu'elle est déjà utilisée. Cinq, DHCPACK : la confirmation de la réservation, avec les informations supplémentaires. Six, DHCPNAK : le rejet de la demande de réservation. Sept, DHCPRELEASE : la restitution de la réservation. Et huit, DHCPINFORM : une demande d'informations supplémentaires.

D'autres messages ont été ajoutés par la suite.

### Les extensions courantes de DHCP

D H C P peut diffuser diverses informations de configuration, chacune identifiée par un code. Le code zéro, Pad, est un bourrage pour l'alignement. Le code un donne le masque de sous-réseau. Le code trois, le routeur par défaut. Le code six, le ou les serveurs D N S. Le code quarante-deux, le ou les serveurs N T P. Le code soixante-six, le nom du serveur T F T P, appelé next server. Le code soixante-sept, le fichier de démarrage. Et le code deux cent cinquante-deux, la configuration automatique du proxy, W P A D, de façon non officielle.

### IP Address Management (IPAM)

Définition : dans certaines grandes entreprises, une gestion centralisée des adresses I P est nécessaire, notamment avec I P V six. L'IPAM aide à planifier l'allocation des adresses, et donc une partie des informations utilisées par le D N S et le D H C P.

### DHCP snooping

Le principe est le même que pour l'I G M P snooping. Sur les switches administrables, un agent D H C P est parfois lancé pour filtrer le protocole, afin d'éviter les utilisations abusives ou la pollution inutile du réseau.

### Relais DHCP

Définition : le relais D H C P capte les flux D H C P d'un segment, en broadcast ou en multicast, et les transmet à un serveur distant.

Les échanges entre le relais et le serveur se font en unicast ; c'est le relais qui reconstruit les multicasts et les broadcasts nécessaires sur le segment.

## Le protocole ICMP appliqué à IPv6 (ICMPv6)

Définition : I C M P V six est semblable à I C M P V quatre, mais ses messages ont été remaniés pour le rendre plus pertinent.

Cette refonte a notamment supprimé le protocole A R P et I G M P, et ajouté des mécanismes de configuration automatique.

### Neighbor Discovery Protocol (NDP)

Définition : N D P, Neighbor Discovery Protocol, remplace A R P par un protocole multicast qui passe par I C M P sur I P V six. Un protocole dédié n'est plus nécessaire : un message I C M P suffit.

De nouveaux messages apparaissent ; ils sont aussi utilisés par SLAAC, qu'on verra plus loin. Code cent trente-trois : Router Solicitation, R S, la découverte de routeurs. Cent trente-quatre : Router Advertisement, R A, l'annonce de routeur. Cent trente-cinq : Neighbor Solicitation, N S, la découverte de voisin. Cent trente-six : Neighbor Advertisement, N A, l'annonce de voisin. Et cent trente-sept : Redirect, une redirection de trafic émise par un routeur.

### Duplicate Address Detection (DAD)

Définition : DAD, Duplicate Address Detection, détecte la présence d'une adresse I P en double sur le réseau.

Son fonctionnement est le suivant. Un hôte qui démarre envoie un N S. Si un N A revient, l'adresse est déjà prise : une erreur est signalée, et l'hôte renonce à cette adresse. Si aucun N A ne revient avant la fin d'un délai de deux secondes, avec un nouvel envoi de N S au bout d'une seconde, l'adresse est considérée comme libre, et elle est affectée.

Il en existe aussi une version sécurisée, Secure Neighbor Discovery, SEND, récente et pas encore prise en charge par tous les systèmes.

### Path MTU Discovery (PMTUD)

Rappel : en I P V six, les routeurs ne fragmentent plus les paquets, et la MTU minimale est de mille deux cent quatre-vingts octets.

Définition : P M T U D, Path MTU Discovery, détecte la MTU minimale d'un chemin donné, et confie la fragmentation aux extrémités, c'est-à-dire aux hôtes, pour soulager les routeurs.

La MTU peut varier d'une connexion à l'autre, en plus d'être limitée globalement si besoin. Elle est abaissée à chaque réception d'un message I C M P V six de type deux, Packet too big.

### Multicast Listener Discovery (MLD)

Définition : M L D, Multicast Listener Discovery, remplace I G M P par des messages I C M P dédiés.

Code cent trente : Query, qui vérifie la présence d'au moins un abonné. Codes cent trente et un, pour M L D version un, et cent quarante-trois, pour M L D version deux : Report, qui annonce la présence d'un abonné. Et code cent trente-deux : M L D Done, le retrait d'un abonné.

## Le protocole SLAAC pour IPv6

Définition : SLAAC, State-Less Address Auto-Configuration, permet à un hôte de choisir automatiquement son numéro d'hôte au démarrage, en récupérant les informations du réseau auprès d'un routeur.

Au démarrage d'un hôte I P V six, cinq étapes se succèdent. Un : l'hôte prend une adresse I P V six Link-Local, et lance DAD sur cette adresse. Deux : il émet un R S. Trois : si un routeur est présent, celui-ci répond par un R A. Quatre : grâce au R A, l'hôte connaît le ou les préfixes du réseau, et peut choisir un numéro d'hôte. Cinq : il ajoute les éventuelles routes indiquées dans le R A.

### Techniques d'affectation d'adresses IPv6

Définition, l'affectation statique : les adresses sont affectées à la main. C'est utile pour les serveurs, dont on doit connaître l'adresse.

Définition, l'E U I soixante-quatre : l'adresse MAC sert de clé unique pour construire le numéro d'hôte.

Une adresse E U I soixante-quatre se construit ainsi. On récupère l'adresse MAC, sur quarante-huit bits, et on la sépare en deux moitiés. On place l'identifiant du fabricant, le MAC vendor ID, du côté des poids forts. On insère F F F E au milieu. On place le numéro de série, le MAC serial ID, du côté des poids faibles. Et on inverse le bit U L, le septième bit du premier octet, de valeur deux en hexa, qui passe à un pour une adresse MAC universelle.

Définition, les adresses temporaires : l'adresse est générée aléatoirement, par exemple à partir de l'heure. Le résultat dépend de l'implémentation.

Définition, les Cryptographically Generated Addresses, ou C G A : certaines données passent par une fonction de hachage pour produire une adresse stable, mais différente de l'E U I soixante-quatre. Le principe est le suivant. On hache une clé publique avec un aléa et un compteur de tours, ce qui donne une valeur intermédiaire. On hache ensuite ensemble les soixante-quatre bits du préfixe et cette valeur intermédiaire. Et les soixante-quatre bits de poids faible du résultat forment l'adresse d'hôte.

Définition, les Stable Privacy Addresses : des paramètres fixes servent à construire une adresse stable, sur un principe inspiré des C G A. Ces paramètres sont le préfixe de réseau, le nom de l'interface réseau, un secret, et un compteur d'adresses en double, incrémenté en cas de conflit.

## Le protocole DHCP appliqué à IPv6 (DHCPv6)

En théorie, D H C P V six fonctionne comme D H C P V quatre : le principe est le même, mais les options ont été remaniées.

### Modes d'attribution d'adresse automatique

Il existe trois modes. En SLAAC, l'hôte s'attribue lui-même son adresse avec SLAAC et N D P, et découvre la passerelle grâce aux messages R S et R A. En D H C P sans état, l'adresse est attribuée par SLAAC, et les informations complémentaires sont demandées par D H C P. Et en D H C P avec état, D H C P V six remplace complètement SLAAC et N D P.

### Acquisition via DHCPv6 avec état

L'acquisition se fait là aussi en quatre messages. Le client sollicite : SOLICIT. Le serveur s'annonce : ADVERTISE. Le client demande : REQUEST. Et le serveur répond : REPLY. L'animation de cette partie déroule cet échange.

### Particularités de DHCPv6

Les messages D H C P V six utilisent les adresses Link-Local et l'adresse de multicast F F zéro deux, deux fois deux-points, un, deux-points, deux. Et pour identifier les hôtes, D H C P V quatre utilisait historiquement les adresses MAC, alors que D H C P V six utilise les DHCP Unique IDentifiers, les D U I D.

## Fiche récapitulative

À retenir.

L'écho I C M P : Echo Request, type huit, et Echo Reply, type zéro.

Time Exceeded, type onze : le T T L est arrivé à zéro ; c'est la base de traceroute.

D H C P V quatre : DISCOVER, puis OFFER, puis REQUEST, puis ACK.

D H C P V six avec état : SOLICIT, ADVERTISE, REQUEST, REPLY, sur l'adresse F F zéro deux deux-points deux-points un deux-points deux, avec les D U I D.

N D P, dans I C M P V six : R S cent trente-trois, R A cent trente-quatre, N S cent trente-cinq, N A cent trente-six, Redirect cent trente-sept.

Les remplacements en I P V six : A R P devient N D P, I G M P devient M L D, et la fragmentation par les routeurs laisse place à P M T U D.

Et SLAAC : adresse Link-Local et DAD, puis R S, puis R A qui donne le préfixe, puis choix du numéro d'hôte, puis ajout des routes.
