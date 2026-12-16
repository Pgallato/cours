---
source: cbbbbc00242f39a2431b13e1dd6ccc26ccbd02ce
---

## Rappel sur les conversions de base

### Formation d'un nombre binaire

Par convention, on écrit le bit de poids fort à gauche et le bit de poids faible à droite. Sur un octet, les huit bits valent, de gauche à droite : cent vingt-huit, soixante-quatre, trente-deux, seize, huit, quatre, deux et un.

Un exemple : le nombre décimal deux cent deux. On le décompose en cent vingt-huit, plus soixante-quatre, plus huit, plus deux. On met donc à un les bits de poids cent vingt-huit, soixante-quatre, huit et deux, et à zéro tous les autres. Deux cent deux s'écrit ainsi un un zéro zéro, un zéro un zéro.

### Formation d'un nombre hexadécimal

À partir de l'écriture binaire, le passage à l'hexadécimal est assez simple : chaque groupe de quatre bits donne un chiffre hexadécimal.

Reprenons deux cent deux. Le premier groupe de quatre bits, un un zéro zéro, vaut douze, c'est-à-dire C en hexadécimal. Le second groupe, un zéro un zéro, vaut dix, c'est-à-dire A. Deux cent deux s'écrit donc C A en hexadécimal.

L'animation de cette partie permet de convertir un nombre entre décimal, binaire et hexadécimal, en partant de deux cent deux.

## Principes élémentaires du protocole IPv4

Définition : I P, Internet Protocol, est une famille de protocoles de communication pour réseaux informatiques.

I P a pour but de relier des terminaux entre eux, quel que soit le moyen employé dans les couches inférieures. C'est un système non connecté, c'est-à-dire sans état, et best effort, au mieux : il ne garantit ni le débit, ni l'intégrité, ni la délivrance, ni l'absence de duplication, ni l'ordre d'arrivée des paquets. I P a donc besoin d'autres protocoles autour de lui, notamment I C M P.

Définition : une adresse I P V quatre tient sur trente-deux bits. Elle se note en décimal, par blocs de huit bits, c'est-à-dire d'un octet, séparés par des points. Elle comporte donc quatre nombres compris entre zéro et deux cent cinquante-cinq.

Par exemple, cent quatre-vingt-douze point cent soixante-huit point dix point vingt, un point un point un point un, et deux cent vingt-quatre point zéro point zéro point cinq sont des adresses valides. En revanche, deux cent soixante-cinq point cent vingt-cinq point neuf point un ne l'est pas, car deux cent soixante-cinq dépasse deux cent cinquante-cinq.

## La segmentation des réseaux IP

### Découpage des réseaux

Si l'on a découpé le réseau Ethernet, il faut aussi qu'I P connaisse ce découpage. Pour cela, on affecte un numéro de réseau I P à chaque segment, et il faut indiquer ce numéro quelque part : c'est le rôle du masque de sous-réseau.

### Masque de sous-réseau

Définition : le masque de sous-réseau permet de déterminer le numéro de réseau à partir d'une adresse I P. Il est constitué de bits à un du côté des poids forts, suivis de bits à zéro du côté des poids faibles.

Quelques exemples. Vingt-quatre bits à un suivis de huit bits à zéro, c'est le masque deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point zéro. Seize bits à un suivis de seize zéros, c'est deux cent cinquante-cinq point deux cent cinquante-cinq point zéro point zéro. Neuf bits à un, puis des zéros, c'est deux cent cinquante-cinq point cent vingt-huit point zéro point zéro. En revanche, huit bits à un, seize bits à zéro, puis de nouveau huit bits à un, c'est un masque invalide : un bit à un ne peut pas suivre des bits à zéro.

Utilisation du masque : il permet d'isoler, par des opérations binaires, la partie réseau et la partie hôte d'une adresse. L'adresse ET le masque, avec un ET logique, donne le numéro de réseau. L'adresse ET le NON du masque, c'est-à-dire le masque inversé, donne le numéro d'hôte. Et le numéro de réseau, auquel on ajoute deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq ET le masque inversé, donne l'adresse de diffusion du réseau : on met à un tous les bits de la partie hôte.

Un exemple : que peut-on déduire de l'adresse cent quatre-vingt-douze point zéro point deux point cent trente et un, associée au masque deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point zéro ? Le masque garde les trois premiers octets. Le réseau est donc cent quatre-vingt-douze point zéro point deux point zéro. L'hôte est zéro point zéro point zéro point cent trente et un. Et la diffusion est cent quatre-vingt-douze point zéro point deux point deux cent cinquante-cinq.

L'animation de cette partie refait ce calcul en binaire : on y choisit une adresse et un préfixe, et elle affiche le réseau, l'hôte et la diffusion.

### Classes historiques IPv4

À l'origine, les adresses étaient réparties par groupes, en fonction de l'usage envisagé. On les reconnaît aux premiers bits du premier octet.

La classe A commence par le bit zéro : premier octet de zéro à cent vingt-sept. C'était l'espace adressable pour les grands réseaux.

La classe B commence par les bits un, zéro : premier octet de cent vingt-huit à cent quatre-vingt-onze, pour les réseaux moyens.

La classe C commence par les bits un, un, zéro : de cent quatre-vingt-douze à deux cent vingt-trois, pour les petits réseaux.

La classe D commence par les bits un, un, un, zéro : de deux cent vingt-quatre à deux cent trente-neuf. Ce sont les adresses de multidiffusion.

Et la classe E commence par les bits un, un, un, un : de deux cent quarante à deux cent cinquante-cinq. Elle est réservée, et n'a jamais été utilisée.

Remarque : aujourd'hui, seules les classes D et E sont encore pertinentes.

### CIDR

Définition : le Classless Inter-Domain Routing, le CIDR, remédie au grand gâchis des adresses I P V quatre. Il abolit la notion de classe et introduit un mécanisme d'agrégation, qui réduit aussi la taille des tables de routage. Il introduit en parallèle une nouvelle notation du masque : le nombre de bits à un, écrit après une barre oblique.

Un exemple : cent quatre-vingt-douze point cent soixante-huit point un point cent trente et un, slash vingt-quatre.

Attention : comme on ne pouvait plus déduire le masque de l'adresse elle-même, il a fallu revoir certains protocoles de routage.

### Adresses techniques IPv4

Zéro point zéro point zéro point zéro, slash zéro, est l'adresse dite indéfinie. Deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq, slash trente-deux, est le broadcast général. Dans un réseau en slash vingt-quatre, l'adresse qui se termine par deux cent cinquante-cinq est le broadcast limité à ce réseau, et celle qui se termine par zéro est le numéro du réseau.

### Adresses réservées ou remarquables en IPv4

Trois plages sont réservées à un usage privé : dix point zéro point zéro point zéro, slash huit ; cent soixante-douze point seize point zéro point zéro, slash douze ; et cent quatre-vingt-douze point cent soixante-huit point zéro point zéro, slash seize.

Certaines adresses ont un rôle spécial. Cent vingt-sept point zéro point zéro point zéro, slash huit, est réservé à la boucle locale, en anglais loopback. Et cent soixante-neuf point deux cent cinquante-quatre point zéro point zéro, slash seize, est utilisé par l'adressage automatique APIPA.

D'autres blocs sont réservés. Cent point soixante-quatre point zéro point zéro, slash dix, pour le Carrier Grade NAT. Cent quatre-vingt-douze point zéro point zéro point zéro, slash vingt-quatre, pour l'I E T F. Et trois blocs en slash vingt-quatre pour les tests et la documentation : cent quatre-vingt-douze point zéro point deux point zéro, appelé Test 1 ; cent quatre-vingt-dix-huit point cinquante et un point cent point zéro, Test 2 ; et deux cent trois point zéro point cent treize point zéro, Test 3. Enfin, cent quatre-vingt-douze point quatre-vingt-huit point quatre-vingt-dix-neuf point zéro, slash vingt-quatre, sert à l'anycast six to four.

### Adresses de multicast IPv4

Voici quelques adresses de multicast courantes, toutes de la forme deux cent vingt-quatre point zéro point zéro point quelque chose. Deux cent vingt-quatre point zéro point zéro point un : tous les systèmes. Point deux : tous les routeurs. Point cinq : les routeurs O S P F version deux. Point neuf : les routeurs RIP version deux. Point dix-huit : V R R P. Et point vingt-deux : I G M P.

## Le routage local

Définition : le routage consiste à envoyer un paquet I P à un hôte capable de le délivrer à sa destination, lorsque celle-ci n'est pas voisine. Pour savoir à qui envoyer un paquet, un hôte consulte sa table de routage.

### Routage statique vs. dynamique

Avec le routage statique, les tables de routage sont remplies à la main. Avec le routage dynamique, un ou plusieurs protocoles ajoutent et retirent à la volée des réseaux dans les tables de routage. Le routage dynamique n'est pas étudié dans ce cours.

### Contenu d'une table de routage

Une table de routage contient les segments locaux, la passerelle par défaut, dont on parle juste après, et des routes explicites.

L'exemple de table de routage affiché à l'écran contient trois lignes. La première indique que le réseau cent soixante-douze point vingt point quarante point zéro, slash vingt-quatre, est directement branché sur l'interface e n o un. La deuxième indique que la route par défaut passe par cent soixante-douze point vingt point cent point un. Et la troisième indique que le réseau cent soixante-douze point vingt point quatre-vingt-dix point zéro, slash vingt-quatre, s'atteint via le routeur cent soixante-douze point vingt point cent point cent dix.

### Routes statiques

Une route statique indique le routeur à utiliser pour atteindre un sous-réseau donné.

L'exemple de cette partie donne quatre routes statiques. Le grand réseau cent soixante-douze point vingt point zéro point zéro, slash seize, passe par le routeur point cent point un. Les deux petits réseaux cent soixante-douze point vingt point quatre-vingt-dix et point quatre-vingt-onze, en slash vingt-quatre, passent par le routeur point cent point cent dix. Et le réseau cent soixante-douze point trente et un point zéro point zéro, slash seize, passe par le routeur point cent point un.

Sélection : les routes dont le masque est le plus précis sont choisies en premier. La métrique peut aussi influencer le poids d'une route, et donc sa priorité.

### Passerelle par défaut

Il est impossible d'enregistrer manuellement toutes les routes. On utilise donc l'adresse indéfinie, zéro point zéro point zéro point zéro slash zéro, comme route par défaut. Son masque est le moins précis possible : elle n'est donc choisie que si aucune autre route ne convient.

Un cas réel : sous Windows, la commande PowerShell Get-NetRoute affiche la table de routage. On y trouve une ligne dont la destination est zéro point zéro point zéro point zéro slash zéro, et le prochain saut cent quatre-vingt-douze point cent soixante-huit point un point un : c'est la passerelle par défaut.

### Fragmentation des paquets

Définition : le multiplexage et l'empilement de protocoles obligent à découper les données en petites unités : c'est la fragmentation.

Il arrive qu'un fragment ne soit pas assez petit, et qu'il faille le fragmenter de nouveau. C'est le cas par exemple avec l'en-tête d'authentification IPSec, un tunnel P P P o E ou un empilement de VPN.

### Maximum Transmission Unit (MTU)

Définition : la MTU, Maximum Transmission Unit, est le nombre maximal d'octets qu'on peut transférer dans un paquet sans devoir le fragmenter.

Voici quelques valeurs courantes. Sur Ethernet, mille cinq cents octets. En P P P o E, mille quatre cent quatre-vingt-douze. En A D S L sur A T M, mille quatre cent soixante-huit. En P P P o A, l'A D S L français, mille quatre cent soixante. Et avec IPSec, on retire quarante octets à la MTU, parfois soixante-huit, ce qui donne généralement mille quatre cent vingt.

## Fiche récapitulative

À retenir.

Une adresse I P V quatre : trente-deux bits, quatre octets de zéro à deux cent cinquante-cinq séparés par des points.

Le numéro de réseau : l'adresse ET le masque.

Le numéro d'hôte : l'adresse ET le masque inversé.

La diffusion : le numéro de réseau, avec tous les bits de la partie hôte à un.

La notation CIDR : slash n signifie n bits à un dans le masque ; par exemple, slash vingt-quatre correspond à deux cent cinquante-cinq point deux cent cinquante-cinq point deux cent cinquante-cinq point zéro.

Les plages privées : dix point zéro point zéro point zéro slash huit, cent soixante-douze point seize point zéro point zéro slash douze, et cent quatre-vingt-douze point cent soixante-huit point zéro point zéro slash seize.

Les adresses spéciales : cent vingt-sept point zéro point zéro point zéro slash huit pour la boucle locale, cent soixante-neuf point deux cent cinquante-quatre point zéro point zéro slash seize pour APIPA, et zéro point zéro point zéro point zéro slash zéro, l'adresse indéfinie.

Le routage : le masque le plus précis d'abord, et la passerelle par défaut, c'est la route zéro point zéro point zéro point zéro slash zéro.

Et la MTU d'Ethernet : mille cinq cents octets.
