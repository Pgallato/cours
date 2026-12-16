---
source: 8ca541f38dfdfb899da18a1580c2c16bcf90dcf3
---

## Principes élémentaires communs à TCP et UDP

### Le port

Définition : le port sert à multiplexer et démultiplexer des communications sur un même hôte.

Un port est codé sur seize bits : il va donc de zéro à soixante-cinq mille cinq cent trente-cinq. Certains numéros sont réservés et enregistrés auprès de l'IANA. Côté serveur, le numéro de port est souvent un indicateur fiable du service utilisé. Et le port source et le port destination peuvent parfois être identiques.

Voici quelques ports connus. H T T P et H T T P S : quatre-vingts et quatre cent quarante-trois, et aussi huit mille quatre-vingts, voire huit mille quatre cent quarante-trois. LDAP et LDAPS : trois cent quatre-vingt-neuf et six cent trente-six. S S H : vingt-deux. D N S : cinquante-trois, et huit cent cinquante-trois pour le D N S sur T L S. F T P : vingt pour les données et vingt et un pour le contrôle. Le service d'activation de Microsoft, MS-KMS : mille six cent quatre-vingt-huit, de façon non officielle. Et RADIUS : mille huit cent douze et mille huit cent treize.

Attention : le port n'indique pas toujours le protocole ! Beaucoup de services utilisent H T T P sur un autre port que quatre-vingts. Par exemple, six cent trente et un pour I P P, dont CUPS. Trois mille pour Grafana. Huit mille quatre-vingt-seize et huit mille neuf cent vingt pour Jellyfin, en H T T P et en H T T P S. Neuf mille quatre-vingt-dix et neuf mille quatre-vingt-onze pour l'administration d'OpenFire, en H T T P et en H T T P S. Et cinq mille pour toute une série de logiciels : ASP point NET Core, le serveur de développement de Flask, Docker Registry, l'administration de 3CX, le proxy d'AWS Elastic Beanstalk, Frigate NVR, les NAS Synology, et d'autres encore.

Un peu d'historique. Les ports dits bien connus, en anglais well-known, ou ports système, vont de zéro à mille vingt-trois. Sur les systèmes de type Unix, il fallait être administrateur, root, pour les utiliser. C'est moins vrai aujourd'hui, même si le principe persiste.

Les autres numéros se répartissent en deux plages. La plage des numéros enregistrés va de mille vingt-quatre à quarante-neuf mille cent cinquante et un. La plage des numéros dynamiques, ou éphémères, va de quarante-neuf mille cent cinquante-deux à soixante-cinq mille cinq cent trente-cinq, même si certaines applications y utilisent un port fixe de manière non officielle : WireGuard sur cinquante et un mille huit cent vingt, ActiveMQ sur soixante et un mille six cent seize.

### Généricité des données

Principe : la couche transport ne définit pas les données qu'elle transporte.

On peut donc choisir librement de changer les numéros de port par défaut. Un serveur H T T P peut très bien écouter sur le port T C P vingt-cinq, et un serveur de courrier sur le port T C P quatre-vingts, même si c'est peu recommandé.

### Poignée de main

Définition : la poignée de main est l'échange initial qui établit une connexion entre deux systèmes.

La poignée de main permet de s'assurer que la partie distante est bien présente, et de négocier des paramètres. Elle implique un état de connexion, qu'il faut ensuite suivre.

L'animation de cette partie en montre l'exemple classique, la poignée de main en trois temps : le client envoie un message au service, le service répond, le client confirme, puis les données circulent dans les deux sens. Des variantes existent, ainsi que des superpositions protocolaires.

### Les sockets

Définition : les sockets sont les interfaces qui permettent à une application d'utiliser une pile réseau ; c'est une A P I.

Sous Linux, par exemple, il existe deux grandes familles de sockets. Les sockets AF INET utilisent le réseau T C P I P : une adresse I P, un port et un protocole de transport. Elles sont de type stream pour T C P, et de type datagram pour U D P. Les sockets AF UNIX, elles, utilisent les canaux de communication entre processus : elles s'appuient sur le nom d'un fichier pivot et sur ses droits d'accès.

Sous Windows, l'équivalent s'appelle Winsock. Il existe enfin des sockets Raw, en mode brut au-dessus d'I P, donc sans mécanisme de transport.

Les sockets sont étudiées en cours de programmation ; elles ne sont pas l'objet de ce cours.

## Principe et fonctionnement d'UDP

Définition : U D P, User Datagram Protocol, est un protocole de transmission de données sans état.

U D P fournit seulement deux choses : une somme de contrôle des datagrammes, et le multiplexage grâce aux soixante-cinq mille cinq cent trente-six ports possibles.

### Le mode non connecté

Principe : U D P est non connecté, donc les datagrammes sont émis sans garantie de délivrance.

U D P est utilisé par exemple pour les flux audio ou vidéo à débit adaptatif, où l'encodage des données compense les pertes. Pour les protocoles sans connexion et peu volumineux, comme le D N S, historiquement, ou Kerberos. Et pour les tunnels VPN, qui n'ont pas à suivre les connexions des couches supérieures.

## Principe et fonctionnement de TCP

Définition : T C P, Transmission Control Protocol, est un protocole de transmission de données avec état et garantie de délivrance.

T C P fournit une somme de contrôle des segments ; le multiplexage grâce aux soixante-cinq mille cinq cent trente-six ports possibles ; un contrôle de congestion ; la remise dans l'ordre des segments à l'arrivée ; la suppression des doublons ; et la garantie d'établissement de la connexion.

### Le segment TCP

Définition : le segment T C P est un élément de données, de métadonnées, ou des deux, d'une connexion T C P. Un segment a un début et une fin, et les segments s'enchaînent : le début du segment B suit immédiatement la fin du segment A.

### Le mode connecté

Principe : T C P est connecté. Il fournit des garanties de délivrance, ou au minimum une notification d'échec.

T C P est utilisé par exemple pour les transferts de fichiers, où les données doivent arriver dans l'ordre, et pour les systèmes de commande à distance, où les commandes, les acquittements et les réponses doivent être émis et reçus de façon fiable.

### La fenêtre TCP

Définition : la fenêtre T C P permet d'envoyer une certaine quantité de données sans attendre d'acquittement.

La fenêtre peut être agrandie ou réduite dynamiquement, et elle avance au rythme des acquittements. Divers mécanismes permettent d'optimiser son utilisation.

### Ouvrir une connexion

Pour ouvrir une connexion, le client envoie un SYN au service. Le service répond par un SYN plus ACK. Et le client termine par un ACK. L'animation de cette partie déroule cet échange.

### Échanger sur une connexion TCP

Remarque sur le numéro d'acquittement : c'est celui du prochain octet attendu. Après avoir reçu les octets deux cent cinquante-sept à cinq cent douze, le service répond ACK cinq cent treize.

Premier cas, l'échange simple. Le client envoie les octets deux cent cinquante-sept à cinq cent douze ; le service répond ACK cinq cent treize. Le client envoie ensuite les octets cinq cent treize à sept cent soixante-huit ; le service répond ACK sept cent soixante-neuf.

Deuxième cas, les acquittements multiples, avec une fenêtre T C P de mille vingt-quatre. Le client envoie trois segments à la suite, sans attendre : de deux cent cinquante-sept à cinq cent douze, de cinq cent treize à sept cent soixante-huit, et de sept cent soixante-neuf à mille vingt-quatre. Un seul acquittement revient : ACK mille vingt-cinq.

Troisième cas, la perte d'un segment, sans optimisation. Le segment deux cent cinquante-sept à cinq cent douze est perdu. Le client attend la fin du délai d'expiration, en anglais timeout delay, puis le réémet. Le service l'acquitte alors par ACK cinq cent treize.

Quatrième cas, la perte d'un segment détectée par trois acquittements dupliqués. Le segment cinq cent treize à sept cent soixante-huit est perdu, mais les segments suivants arrivent : de sept cent soixante-neuf à mille vingt-quatre, de mille vingt-cinq à mille deux cent quatre-vingts, de mille deux cent quatre-vingt-un à mille cinq cent trente-six, et de mille cinq cent trente-sept à mille sept cent quatre-vingt-douze. Le service attend toujours l'octet cinq cent treize : il répond trois fois ACK cinq cent treize. Le client comprend, renvoie le segment cinq cent treize à sept cent soixante-huit, et reçoit ACK mille sept cent quatre-vingt-treize, car tout le reste était déjà arrivé.

Chacun de ces cas a son animation dans la page.

### Fermer une connexion

Pour fermer une connexion, le client envoie un FIN. Le service répond par un FIN plus ACK. Et le client termine par un ACK.

### Connexion à un port fermé

Si le client se connecte à un port fermé, il envoie un SYN, et le service répond directement par un RST.

### Retour sur connexion inexistante ou erreur

Autre cas : le client envoie un SYN, le service répond SYN plus ACK, et le client répond par un RST. C'est un retour sur une connexion inexistante, ou une erreur.

### Indicateurs TCP (flags)

Les indicateurs T C P, en anglais flags, sont au nombre de huit. C W R indique la réduction de la fenêtre et le traitement d'une congestion. E C E indique la présence, ou la capacité de gestion, d'une congestion. U R G signale des données urgentes. ACK acquitte des segments. P S H signale un envoi de données, unilatéral. R S T, ou reset, signale une fermeture anormale de la connexion. SYN est une demande d'établissement de connexion. Et FIN est une demande de fin de connexion.

Remarque : E C N, Explicit Congestion Notification, n'est pas un indicateur en soi. C'est le mécanisme de signalement de congestion, porté par les indicateurs E C E et C W R.

### Résumé des états TCP

Voici les états d'une connexion T C P, avec l'hôte concerné.

LISTEN, côté serveur : en attente d'une requête distante. SYN-SENT, côté client : la demande de connexion a été envoyée. SYN-RECEIVED, côté serveur : la demande de connexion a été reçue. ESTABLISHED, des deux côtés : la connexion est établie.

Les états suivants concernent la fermeture, et peuvent toucher le client comme le serveur. FIN-WAIT-1 : fermeture active de la connexion, avec émission du FIN. FIN-WAIT-2 : fin de la fermeture active, en attente du FIN de retour. CLOSE-WAIT : réception des dernières données et retour du FIN. LAST-ACK : attente de l'acquittement du dernier FIN. TIME-WAIT : délai avant l'expiration des segments restants. Et CLOSED : aucun état.

## Les contrôles de flux TCP

### Flux vs. congestion

Définition : le contrôle de flux régule les échanges entre l'émetteur et le récepteur, par exemple lorsque le récepteur a une faible capacité.

Définition : le contrôle de congestion détecte un engorgement du réseau de transport.

### Maximum Segment Size (MSS)

Définition : la M S S, Maximum Segment Size, fixe la taille maximale des données qu'un segment T C P peut transporter.

Elle est liée à la MTU : la M S S est inférieure ou égale à la MTU, moins l'en-tête I P, moins l'en-tête T C P. En I P V quatre sur Ethernet, cela donne mille cinq cents moins vingt moins vingt, soit mille quatre cent soixante octets. Contrairement à la MTU, la M S S n'est pas calculée dynamiquement.

En général, MTU et M S S restent fixes, à leurs valeurs par défaut, sauf dans le cas d'un transport par VPN ou de liaisons particulières.

### Ajustement de la bande passante

Principe : on augmente ou on limite le débit émis en élargissant ou en réduisant la fenêtre T C P.

Cependant, si l'on augmente et diminue le débit du même facteur, par addition dans les deux sens ou par multiplication dans les deux sens, on n'atteint jamais le point optimal.

### Additive Increase Multiplicative Decrease (AIMD)

L'A I M D, augmentation additive et diminution multiplicative, est utilisé pour l'évitement de congestion, en anglais congestion avoidance, une fois la phase de slow start terminée. Pour accélérer, on ajoute à la fenêtre une M S S, c'est la valeur typique. Pour ralentir, on divise le débit émis par deux. La bande passante utilisée finit ainsi par converger vers une valeur optimale.

### Slow start

Principe : on se sert de la fenêtre de congestion pour accélérer progressivement.

L'accélération est exponentielle : la fenêtre de congestion augmente d'une M S S à chaque acquittement reçu, et double donc à chaque aller-retour. La perte d'un paquet déclenche un ralentissement, en réduisant la fenêtre. Un seuil, le slow start threshold, permet de basculer en évitement de congestion, c'est-à-dire en A I M D.

### Fast retransmit

Principe : on renvoie rapidement les paquets qui semblent perdus. En général, c'est la réception de trois ACK dupliqués qui déclenche le fast retransmit.

### Fast recovery

Principe : après un fast retransmit, on attend l'acquittement du segment perdu, voire de toute la fenêtre déjà envoyée. Son intérêt majeur est d'éviter de repasser en mode slow start.

### Algorithmes de gestion de congestion TCP

Plusieurs algorithmes se sont succédé. T C P Tahoe enchaîne slow start puis évitement de congestion, mais sans fast retransmit. T C P Reno fait évoluer Tahoe pour utiliser le fast retransmit. T C P New Reno modifie Reno pour rester en mode fast recovery. T C P Vegas n'attend plus la perte d'un paquet : il se sert du temps d'aller-retour, le Round Trip Time, ou R T T. T C P Westwood réécrit New Reno et assouplit divers mécanismes : prise en compte du R T T, Agile Probing, et Persistent Non Congestion Detection.

T C P SACK, pour Selective ACK, permet de signaler un segment perdu tout en acquittant les segments suivants. T C P CUBIC abandonne l'A I M D, devenu inefficace sur les réseaux à plusieurs gigabits, au profit d'une recherche par dichotomie ; il est utilisé par Linux depuis la version deux point six point dix-neuf. Enfin, T C P C T C P, Compound T C P, utilise une double fenêtre, fondée sur le R T T et sur la bande passante ; il est utilisé par Windows depuis Vista.

### Et pour UDP ?

U D P ne dispose d'aucun mécanisme de contrôle de congestion. Il peut donc saturer la bande passante sans s'en apercevoir, et prendre le dessus sur T C P, qui, lui, réduit son débit.

### Qualité de service sur les réseaux

Définition : la qualité de service, la QoS, regroupe différents moyens et protocoles qui permettent de réguler le trafic sur les routeurs et de lui donner des priorités. La gestion de la QoS sur les routeurs ne fait pas partie de ce cours.

## Autres protocoles du même niveau ou assimilés

### QUIC

Définition : QUIC propose une alternative à T C P pour le transport fiable en mode connecté.

Ses principales fonctionnalités sont les suivantes. La réémission non bloquante des paquets perdus. Le chiffrement obligatoire par T L S. Un traitement déplacé dans l'espace utilisateur, et non plus dans le noyau. Des poignées de main simplifiées. Le découpage des données en flux. L'itinérance des connexions. Et une consommation de bande passante moins agressive qu'U D P, grâce à une qualité de service interne.

### RTP

Définition : le Real-time Transport Protocol, R T P, permet de transporter des données en équivalent temps réel. Il sert aux flux de voix, la voix sur I P, à la visioconférence, et parfois au streaming vidéo, lorsque WebRTC n'est pas utilisé.

Il peut être complété par le Real-Time Streaming Protocol, R T S P, qui sert de télécommande, et par le Real-Time Control Protocol, R T C P, sauf si d'autres protocoles, comme S I P, assurent déjà ce contrôle.

### SCTP

Définition : S C T P, Stream Control Transmission Protocol, propose de remplacer U D P et T C P en associant leurs atouts. Il est orienté message, comme U D P. Il propose des options de transport fiable, comme T C P, et des options de fragmentation et de réassemblage, comme T C P. Et il gère nativement la redondance et la répartition de charge.

Il est surtout utilisé par les opérateurs de téléphonie mobile, pour la signalisation de la voix et pour les SMS.

### TLS

Définition : T L S, Transport Layer Security, fournit un canal chiffré, généralement avec une authentification partielle ou complète, fondée sur la cryptographie asymétrique.

T L S est notamment utilisé par H T T P : H T T P sur T L S, c'est H T T P S.

La poignée de main T L S se déroule ainsi. D'abord la poignée de main T C P : SYN, SYN plus ACK, puis ACK, accompagné cette fois du ClientHello du client. Le serveur répond par son ServerHello et son certificat. Le client envoie l'échange de clés, ClientKeyExchange, et ChangeCipher. Le serveur répond ChangeCipher. Puis les données chiffrées circulent dans les deux sens. L'animation de cette partie déroule cet échange.

### DTLS

Définition : D T L S fournit un équivalent de T L S sur U D P. Il sert notamment à sécuriser R T P, ce qui donne S R T P. C'est un protocole récent et encore peu utilisé.

## La translation d'adresse et de port

Définition : la translation d'adresse, le NAT, consiste à remplacer une adresse I P par une autre.

Cette opération se fait sur un routeur. Si l'on change l'adresse source, on parle de S NAT ; si l'on change l'adresse de destination, on parle de D NAT.

Définition : la translation de port, le PAT, consiste à remplacer un port U D P ou T C P par un autre. Elle se fait elle aussi sur un routeur, mais parfois directement sur la machine concernée.

### Quand faire la translation ?

Cela dépend des cas. Certaines modifications doivent être faites dès l'entrée du paquet dans le routeur, d'autres juste avant sa sortie définitive. Vous le verrez en étudiant le pare-feu Netfilter, sous Linux, et la circulation des paquets dans le noyau.

### Translation d'adresse : cas d'utilisation n° 1

Prenons un paquet qui sort d'un réseau domestique en traversant une box Internet. Suivons-le en quatre étapes.

Étape un : un hôte du réseau local, cent quatre-vingt-douze point cent soixante-huit point un point cent dix, émet vers un serveur d'Internet, cent quatre-vingt-douze point zéro point deux point cent quinze, en passant par la passerelle.

Étape deux : la passerelle remplace l'adresse source par sa propre adresse publique, deux cent trois point zéro point cent treize point cent quatre-vingt-dix-huit. La destination ne change pas.

Étape trois : le serveur distant répond à cette adresse publique.

Étape quatre : la passerelle remplace l'adresse de destination par celle de l'hôte interne, cent quatre-vingt-douze point cent soixante-huit point un point cent dix, et lui renvoie la réponse.

Cette technique s'appelle le masquerading. La passerelle garde un état des connexions sortantes, pour effectuer la traduction retour. La traduction se fait en sortie : c'est un cas particulier de S NAT.

### Translation d'adresse : cas d'utilisation n° 2

Un paquet peut aussi sortir par un routeur qui lui attribue une adresse personnalisée. Le principe est sensiblement le même, mais le routeur n'a pas forcément besoin de suivre l'état des connexions : une adresse est associée statiquement à une autre. Cette technique est parfois utilisée sur les campus universitaires, où un hôte interne a une adresse privée, associée à une adresse publique gérée par le routeur de bordure. C'est une sorte de one-to-one NAT, ou NAT un pour un.

### Translation de port : cas d'utilisation

Free utilise la translation de port pour partager des adresses I P. Quatre abonnés se partagent une seule adresse I P publique, si bien que, par défaut, la Freebox ne la voit plus directement. Seule une plage de ports T C P et U D P lui est relayée depuis Internet ; et en sortie, les ports source peuvent être modifiés, pour éviter les conflits.

### La redirection d'adresse

Définition : la redirection d'adresse envoie une connexion entrante vers une autre adresse, généralement interne.

Elle est utilisée par exemple sur les box Internet, pour exposer des services internes : on indique l'adresse interne à laquelle envoyer le trafic, et le réseau extérieur ne connaît que l'adresse de la passerelle. Sous Linux, on utilise l'argument jump-to d'iptables, ou dnat to de nftables.

### La redirection de port

Définition : la redirection de port envoie une connexion entrante sur un port vers un autre port. On l'utilise par exemple sur un serveur, pour rediriger le port quatre-vingts vers le port huit mille quatre-vingts.

Attention : le protocole doit rester le même, ou bien le client doit savoir quel protocole parler. On ne redirige pas le port quatre-vingts vers le port quatre cent quarante-trois par PAT.

### Le cumul redirection adresse / port

Définition : on peut combiner une translation d'adresse et une translation de port.

C'est le cas par exemple pour exposer un service interne derrière une Freebox : on traduit à la fois l'adresse et le port, par exemple de cent quatre-vingt-douze point zéro point deux point cent dix, port quatre cent quarante-trois, vers cent quatre-vingt-douze point cent soixante-huit point un point cent dix, port huit mille quatre cent quarante-trois. Ou encore pour exposer un service local à un hôte, par exemple de cent quatre-vingt-douze point cent soixante-huit point un point cent dix, port quatre cent quarante-trois, vers cent vingt-sept point zéro point zéro point un, port neuf mille quatre-vingt-onze.

## Pour aller plus loin : fonctionnements avancés

### Principe du tunnel

Définition : un tunnel transporte des données d'un réseau à un autre, en faisant abstraction du transport intermédiaire. La figure montre un nœud source relié à un routeur A, un tunnel entre le routeur A et le routeur B, puis le routeur B relié au nœud destination.

### Quelques types de tunnels

Définition : dans un tunnel I P in I P, un paquet I P est transporté dans un autre paquet I P. Par exemple pour faire passer I P V six sur I P V quatre, I P V quatre sur I P V six, ou pour créer un pont I P entre deux LAN.

Définition : G R E, Generic Routing Encapsulation, transporte des données de façon générique, pas forcément I P. Soit directement au-dessus d'I P, avec le numéro de protocole quarante-sept. Soit via U D P, sur le port quatre mille sept cent cinquante-quatre.

Parmi les tunnels dits VPN, on trouve d'abord IPSec, directement prévu par les protocoles I P : c'est bien I P qui est chiffré. Les clés sont négociées par un logiciel externe. Il est complexe, mais très fiable, notamment en entreprise. Ensuite OpenVPN, un tunnel de type S S L ou T L S, au niveau application, qui comprend un logiciel et un pilote réseau à part entière. Il est vieillissant. Enfin WireGuard, qui tente de réunir le meilleur des deux mondes : un pilote noyau, la sécurité dès la conception, et une prise en main relativement facile.

Définition : M P L S, Multiprotocol Label Switching, permet de transporter tout type de trafic : I P V quatre, I P V six, A T M, Ethernet, et d'autres. Très léger et très rapide, il remplace le routage I P. Les opérateurs l'apprécient pour les VPN entre les sites de leurs clients.

Contrainte : tous les routeurs du système autonome, l'A S, doivent gérer M P L S. Les routeurs de bordure posent et retirent les étiquettes, sur un principe inspiré du VLAN.

## Fiche récapitulative

À retenir.

Le port : seize bits, de zéro à soixante-cinq mille cinq cent trente-cinq. Les ports système vont de zéro à mille vingt-trois, les ports enregistrés de mille vingt-quatre à quarante-neuf mille cent cinquante et un, et les ports dynamiques de quarante-neuf mille cent cinquante-deux à soixante-cinq mille cinq cent trente-cinq.

U D P est sans état : une somme de contrôle et le multiplexage, c'est tout.

T C P est avec état : contrôle de congestion, remise dans l'ordre, suppression des doublons et garantie de délivrance.

L'ouverture : SYN, puis SYN plus ACK, puis ACK. La fermeture : FIN, puis FIN plus ACK, puis ACK. Le refus, sur un port fermé : SYN, puis RST.

Le fast retransmit se déclenche sur trois ACK dupliqués.

T L S : H T T P sur T L S donne H T T P S ; et D T L S, c'est T L S sur U D P.

Enfin le NAT : le S NAT modifie la source, par exemple le masquerading ; le D NAT modifie la destination, par exemple la redirection ; et le PAT modifie les ports.
