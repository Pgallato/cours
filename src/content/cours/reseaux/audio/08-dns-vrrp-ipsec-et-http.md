---
source: fb15a142385104214a90667028f0d771114bbc5a
---

## Le protocole DNS

### À l'époque d'ARPANET : les fichiers hosts

Un point historique : avant le D N S, pour connaître les noms associés aux adresses, on s'échangeait des fichiers.

L'exemple de cette partie est un fichier slash etc slash hosts de trois lignes. La première associe cent vingt-sept point zéro point zéro point un au nom localhost. La deuxième associe cent vingt-sept point zéro point un point un au nom complet de la machine, suivi de son nom court. Et la troisième associe l'adresse de bouclage I P V six, deux-points deux-points un, au nom localhost et à deux alias.

Chaque ligne du fichier hosts contient donc une adresse I P, un nom d'hôte principal, puis un ou plusieurs alias.

### L'invention du DNS dans les universités américaines

Il fallait distribuer ce fichier à toutes les machines, dans toutes les universités, ce qui devenait vite pénible. Stanford a alors inventé le Domain Name System, et Berkeley son implémentation, Berkeley Internet Name Domain, BIND.

### Normalisation du DNS

Le D N S est défini par un ensemble de R F C. Voici les principales. La R F C six cent huit, sur le fichier hosts. La mille trente-quatre, qui donne les principes du protocole D N S, et la mille trente-cinq, ses spécifications techniques. La mille cinq cent quatre-vingt-onze, sur la racine et les T L D historiques. La six mille huit cent quatre-vingt-quinze, les recommandations de l'IANA. La huit mille quatre cent quatre-vingt-quatre, le D N S over H T T P S. La huit mille quatre cent quatre-vingt-dix-neuf, la terminologie du D N S. Et la liste est à compléter par dizaines !

### La structure du Domain Name System

Le D N S est une arborescence qui part d'une racine, notée par un point. Les domaines de premier niveau, les T L D, forment le premier niveau de la hiérarchie, et les autres domaines les niveaux suivants. La figure de cette partie montre la racine reliée à trois T L D, net, org et fr, et sous chacun un domaine de second niveau : freenode sous net, matrix sous org, et gouv sous fr.

### Les Top Level Domains

On distingue plusieurs catégories de T L D. Les domaines historiques, comme point net, point org ou point com. Les domaines ouverts, comme point info, point ovh ou point clothing. Les domaines parrainés, comme point edu, point gov, point gouv point fr ou point travel. Les domaines restreints, comme point biz, point pro ou point name. Les domaines privés, comme point leclerc, point sncf ou point axa. Et les domaines nationaux, comme point fr, point re, point us ou point de.

### Les domaines de premier niveau spéciaux

Certains domaines de premier niveau sont réservés à des usages particuliers. Point invalid sert à marquer explicitement un nom comme invalide, selon la R F C six mille sept cent soixante et un. Point arpa est utilisé pour les zones inverses. Point example sert à la documentation, toujours selon la R F C six mille sept cent soixante et un ; il est parfois bloqué ! Point localhost est réservé aux adresses de bouclage. Point local est réservé au protocole Zeroconf, par la R F C six mille sept cent soixante-deux : on n'y touche pas ! Point lan est utilisé pour les réseaux locaux, mais il n'est pas officiel ! Point onion désigne les sites du réseau Tor, hors du D N S classique, R F C sept mille six cent quatre-vingt-six. Et point test est réservé aux laboratoires.

### Les Second Level Domains

Les domaines de second niveau sont rattachés à un domaine de premier niveau ; ils marquent la frontière du domaine privé. Chacun peut contenir autant de sous-domaines que nécessaire, qui peuvent eux-mêmes contenir des sous-domaines, et ainsi de suite.

### Les racines alternatives

Définition : lorsqu'on parle du Domain Name System, on fait implicitement référence à l'ICANN et aux treize serveurs racine couramment utilisés.

Il existe pourtant d'autres racines. AlterNIC était le concurrent d'InterNIC avant la création de l'ICANN ; il a disparu. Handshake est un système décentralisé fondé sur une blockchain ; il vise la résilience et complète le D N S classique. Namecoin est un système décentralisé fondé sur une blockchain, propre au T L D point bit. OpenNIC est une racine D N S alternative, qui reprend le mécanisme classique du D N S, mais sans lien avec les racines de l'ICANN et de l'IANA. Et il existe enfin des racines souveraines : le Yeti DNS Project, point chn, ou le Russian National Domain Name System.

### Types d'enregistrements

Définition : le D N S utilise des Resource Records pour catégoriser l'information et la distribuer.

Un enregistrement associe un nom à différentes données, par exemple des adresses I P V quatre ou I P V six, des clés S S H, ou du texte libre.

Voici les enregistrements les plus courants. A : une adresse I P V quatre. Quatre A : une adresse I P V six. P T R : le nom réel, à partir d'une adresse. S O A : la racine d'une zone autoritaire. CNAME : un alias. N S : les serveurs de noms autoritaires. M X : les relais de courrier. T X T : du texte libre. Et D S : la signature de zone, pour DNSSEC.

### Start Of Authority (SOA)

Définition : l'enregistrement S O A, Start Of Authority, indique qu'un serveur fait autorité pour un sous-domaine donné.

Il contient plusieurs champs. Master N S : le serveur maître de la zone. Contact : l'adresse de courriel du gestionnaire du serveur maître. Serial : le numéro de version de la zone. Refresh : l'écart, en secondes, entre les mises à jour des serveurs secondaires, dits esclaves. Retry : le délai, en secondes, entre deux requêtes si la première a échoué. Expire : le délai, en secondes, au bout duquel on déclare la zone invalide si le primaire est injoignable. Min T T L : la durée de vie, en secondes, d'une réponse dans le cache. Et Neg T T L : la durée de vie, en secondes, des réponses aux demandes d'enregistrements inexistants.

### Outils de diagnostic

Plusieurs outils permettent de diagnostiquer le D N S. Ping fait une résolution simple, faute de mieux ! Host vient du paquet bind neuf host. Dig vient du paquet bind neuf dnsutils, depuis Debian Bullseye. Nslookup est obsolète sous Linux, et bientôt obsolète sous Windows. Resolvectl est l'outil du client D N S de systemd, resolved. Et en PowerShell, on utilise Resolve-DnsName.

### Circulation de la requête

Suivons une requête pas à pas. Un : le client cherche l'adresse de w w w point free point fr. Il envoie sa requête à son serveur D N S de rattachement, le résolveur. Deux : le résolveur ne connaît ni ce nom ni ce T L D ; il interroge un serveur racine, en lui demandant où trouver fr. Trois : le serveur racine le renvoie vers un serveur qui fait autorité pour point fr. Quatre : le résolveur repose sa question pour le domaine de second niveau, free point fr. Cinq : le serveur de point fr lui indique une nouvelle autorité, celle de Free. Six : le résolveur interroge alors les serveurs D N S de Free, qu'il connaît désormais. Sept : il obtient enfin la réponse définitive, l'adresse cherchée. Huit : il la renvoie au client.

L'animation de cette partie déroule ces huit étapes.

### Client DNS sous Windows

Définition : le client D N S centralise les requêtes D N S pour offrir un cache, et parfois un peu d'intelligence.

Sous Windows, c'est un service appelé Client DNS qui joue ce rôle. Sans lui, les résolutions fonctionnent moins bien, voire pas du tout selon les versions. On peut le piloter avec des CmdLets PowerShell.

### Client DNS historique sous Linux

Sous Linux, les fichiers historiques de résolution de noms, dont le fameux slash etc slash hosts, sont exploités à travers le Name Service Switch, NSSwitch.

Le client historique se résume essentiellement à NSSwitch, qui choisit entre les fichiers, hosts et resolv point conf, et le D N S, entre autres sources. On peut lui ajouter un cache : NSCD, le Name Service Caching Daemon.

### Client DNS de systemd : systemd-resolved

Systemd-resolved a pour objectif d'éliminer certains mécanismes obsolètes, ou qui ne sont plus activement maintenus. En pratique, il agrège différentes sources de noms ; il émule un résolveur local ; il fait du cache et de la vérification de signatures ; et il remplace slash etc slash resolv point conf par un lien symbolique.

Un exemple de configuration simple et largement utilisée : dans la section Resolve, on indique le serveur D N S, cent quatre-vingt-douze point cent soixante-huit point un point deux cent cinquante-quatre, on active le cache, on active le résolveur local, le stub listener, et on demande la lecture du fichier hosts.

## Pour aller plus loin : le protocole VRRP

Définition : V R R P, Virtual Router Redundancy Protocol, affecte une adresse I P flottante à plusieurs routeurs ou services, afin d'avoir un équipement actif et un ou plusieurs équipements de secours.

Son fonctionnement est le suivant. Les systèmes se mettent d'accord sur la possession d'un jeton, qui autorise à utiliser l'adresse I P. Les participants s'annoncent sur une adresse de multicast. Ils s'attribuent une adresse MAC virtuelle. Et en cas de bascule, des paquets A R P gratuits permettent au nouvel actif de reprendre le contrôle de l'adresse I P virtuelle.

## Pour aller plus loin : le protocole IPSec

Définition : IPSec, Internet Protocol Security, signe ou chiffre les paquets I P.

Un contexte de sécurité, ou association de sécurité, définit le chiffrement du flux pour un ou plusieurs sous-réseaux I P, avec une clé donnée.

La négociation des clés est généralement assurée par Internet Key Exchange, I K E. Selon les implémentations, l'authentification peut passer par Extensible Authentication Protocol, E A P, et ses modules.

## HTTP, un protocole à tout faire ?

Définition : à l'origine, H T T P, HyperText Transfer Protocol, sert simplement à transporter sur le Web des données de différents formats. Aujourd'hui, il transporte des pages Web et leur contenu, voire bien plus.

### Fonctionnement

Un exemple de requête H T T P simple tient en deux lignes : la méthode GET, appliquée à la racine du site, slash, en H T T P version un point un ; puis l'en-tête Host, qui donne le nom du site, ici w w w point perdu point com.

Les principaux verbes, ou méthodes, sont GET, POST, HEAD, PUT, DELETE et CONNECT.

H T T P est un protocole sans état, comme U D P. Cependant, les en-têtes, notamment les cookies, permettent de construire un mode connecté, et de suivre une session du point de vue de l'application Web, à la manière de T C P.

### Utilisation

H T T P est si répandu qu'il a été adapté à de nouveaux usages. WebDAV, pour les transferts de fichiers dans les deux sens, dont CalDAV et CardDAV. Les WebServices, pour les échanges entre machines, comme REST ou SOAP. Les WebSockets, pour les flux full-duplex entre clients et serveur, dont le streaming. WebRTC, pour les flux multimédias pair à pair entre navigateurs, dont R T P. Et le D N S over H T T P, DoH, pour contourner la censure D N S.

Il est donc devenu difficile à filtrer.

### Dérive potentielle

Une idée de réflexion : à force de tout faire passer par H T T P, on oublie les couches inférieures et les protocoles existants, et on réinvente la roue, parfois en mieux, parfois en moins bien.

Conseil : avant de concevoir une solution, regardez l'existant. Il y a sûrement déjà un outil ou un protocole qui fait ce dont vous avez besoin, moyennant une adaptation mineure.

## Fiche récapitulative

À retenir.

L'arborescence du D N S : la racine, notée point, puis les T L D, puis le second niveau, puis les sous-domaines.

Les enregistrements : A pour l'I P V quatre, quatre A pour l'I P V six, P T R pour la résolution inverse, CNAME pour les alias, puis N S, M X, T X T et S O A.

La résolution : le client interroge le résolveur, qui interroge la racine, puis l'autorité du T L D, puis l'autorité du domaine, et obtient la réponse.

Les outils : dig, host, resolvectl, et Resolve-DnsName.

V R R P : une I P flottante, un équipement actif et des secours, une MAC virtuelle, et l'A R P gratuit.

IPSec signe ou chiffre I P, et ses clés sont négociées par I K E.

Et H T T P est sans état ; les cookies permettent de suivre une session ; ses méthodes sont GET, POST, HEAD, PUT, DELETE et CONNECT.
