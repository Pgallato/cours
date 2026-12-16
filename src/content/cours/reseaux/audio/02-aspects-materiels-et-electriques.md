---
source: 870602d9c9fa6e895c0f0f0285b41b28cf6a5561
---

## Le câble coaxial

Définition : un câble coaxial est constitué d'une âme et d'un écran, séparés par un isolant.

La photo de cette partie montre un câble coaxial dénudé par étages. De l'extérieur vers l'intérieur, on voit la gaine extérieure, puis l'écran, qui est une tresse de cuivre, puis l'isolant blanc, et enfin l'âme en cuivre, au centre.

## La paire torsadée

Définition : deux brins enlacés forment une paire torsadée ; un câble rassemble généralement quatre paires.

Torsader les fils atténue l'influence du champ magnétique environnant, et donc certains parasites. Dans une même gaine, les paires ont des pas de torsade différents, pour éviter la diaphonie. Enfin, des écrans limitent encore davantage les parasites : il peut y en avoir un autour du câble, un autour de chaque paire, ou les deux.

La photo montre l'extrémité d'un câble réseau : on y voit bien que les quatre paires n'ont pas le même pas de torsade.

## Le blindage électromagnétique

Définition : le blindage électromagnétique consiste à placer une barrière électromagnétique pour éviter les interférences.

Pour être efficaces, le blindage et les écrans doivent être reliés à la masse.

Les câbles à paires torsadées se désignent par deux lettres, séparées par une barre oblique. U slash U T P, c'est la paire torsadée non blindée, Unfoiled Twisted Pair. F slash U T P : la gaine extérieure est blindée par un feuillard, en anglais foiled. U slash F T P : chaque paire est blindée par un feuillard. Et S slash F T P : la gaine est blindée par une tresse, et chaque paire par un feuillard, Shielded Foiled Twisted Pair. En pratique, il existe de nombreuses variantes, selon l'efficacité de blindage recherchée.

La photo montre un câble S slash F T P dénudé : une tresse métallique entoure l'ensemble, et un feuillard d'aluminium entoure chaque paire.

## La fibre optique

Définition : une fibre optique est un mince brin de verre ou de plastique, enchâssé dans une gaine.

En mono-mode, le rayon laser va tout droit, et le brin sert de guide d'onde. En multi-mode, plusieurs rayons peuvent être émis : on exploite leurs reflets dans le guide d'onde et sur la gaine. En simplex, la communication se fait dans un seul sens. En duplex, elle se fait dans les deux sens, avec donc au moins deux longueurs d'onde lumineuses différentes. Et une même fibre peut transporter plusieurs longueurs d'onde.

Remarque : dans le langage commercial, on parle de fibre noire lorsqu'aucun équipement actif n'est installé à ses extrémités.

## Les connecteurs courants

### Le connecteur BNC

Le connecteur B N C est généralement utilisé pour le Thin Ethernet, en électronique et en radio. Son nom vient de Bayonet Neill-Concelman connector. La photo montre des connecteurs B N C métalliques : un té, un connecteur seul et des bouchons de terminaison.

### Le connecteur 4P4C (RJ9)

Le connecteur quatre P quatre C, appelé R J neuf, sert généralement à relier les combinés téléphoniques à leur appareil. Il comporte quatre contacts et quatre fils : c'est la petite fiche au bout du cordon spiralé du combiné.

### Le connecteur 6P2C (RJ11)

Le connecteur six P deux C, appelé R J onze, sert généralement à relier les appareils téléphoniques non I P. Il comporte six emplacements de contacts et deux fils. La photo montre comment repérer la broche numéro un.

### Le connecteur 8P8C (RJ45)

Le connecteur huit P huit C, dit R J quarante-cinq, est surtout utilisé pour Ethernet. Il sert aussi pour le R S deux cent trente-deux, et parfois sur le terrain avec le R S quatre cent quatre-vingt-cinq et ses dérivés ; certains contacts ne sont alors pas utilisés. Ses huit contacts sont numérotés de un à huit.

### La norme EIA 568

La norme E I A cinq cent soixante-huit fixe l'affectation des brins dans un connecteur R J quarante-cinq pour les réseaux Ethernet. Le tableau de cette partie donne, pour chacune des huit broches, la paire et la couleur du brin dans les deux variantes, cinq cent soixante-huit A et cinq cent soixante-huit B, ainsi que le signal transporté en 10 Base T et en 1 G Base T.

Voici comment le lire. Les broches 4 et 5 portent la paire 1, bleue : le bleu sur la broche 4, le blanc-bleu sur la broche 5. Les broches 7 et 8 portent la paire 4, marron : le blanc-marron sur la 7, le marron sur la 8. Ces quatre broches sont identiques dans les deux variantes.

La différence entre A et B porte sur les broches 1, 2, 3 et 6. En 568 A, les broches 1 et 2 portent la paire verte, blanc-vert puis vert, et les broches 3 et 6 portent la paire orange, blanc-orange sur la 3 et orange sur la 6. En 568 B, c'est l'inverse : l'orange sur les broches 1 et 2, le vert sur les broches 3 et 6. Autrement dit, on échange la paire verte et la paire orange.

Côté signaux, le 10 Base T n'utilise que quatre broches : il émet sur les broches 1 et 2, T D plus et T D moins, et il reçoit sur les broches 3 et 6, R D plus et R D moins. Le gigabit, lui, utilise les quatre paires, nommées D A, D B, D C et D D, chacune avec un fil plus et un fil moins.

### Le connecteur SC

Le connecteur S C, pour la fibre optique, est très utilisé au bureau et chez les particuliers. La photo le montre au bout d'une jarretière optique : c'est un connecteur de forme carrée.

## Le codage « non-return to zero » (NRZ)

Définition : le codage N R Z représente deux états, zéro ou un, par deux valeurs significatives impossibles à confondre, sans état intermédiaire.

Sur le R S deux cent trente-deux, le zéro est codé par plus douze volts, et le un par moins douze volts.

Sur l'U S B, on utilise le N R Z I : un zéro provoque un changement d'état, et un un l'absence de changement. Lors d'une longue suite de un, aucune transition n'a donc lieu : l'horloge portée par les données risque alors d'être perdue. C'est pourquoi l'U S B insère un zéro après six un consécutifs ; on appelle cela le bourrage de bits, en anglais bit stuffing. Ce zéro est retiré à la réception.

## Le codage Manchester

Définition : dans le codage Manchester, ce sont les transitions au milieu de chaque bit qui encodent les données. Dans la convention I triple E huit cent deux point trois, celle d'Ethernet, un front montant code un un, et un front descendant code un zéro. La convention inverse, dite de G. E. Thomas, existe aussi.

Ce codage présente plusieurs caractéristiques. D'abord, il faut émettre au moins deux fois plus vite que le débit des données. Ensuite, le signal porte lui-même son horloge. Enfin, il est moins sensible aux parasites, et moins sensible à l'affaiblissement du signal.

L'animation de cette partie trace, pour une même suite de bits, le signal en N R Z, en N R Z I et en Manchester. On y voit qu'en N R Z I, la longue suite de un ne produit aucune transition, alors qu'en Manchester chaque bit en a une.

## Fiche récapitulative

À retenir.

Le câble coaxial : une âme, un isolant et un écran.

La paire torsadée : la torsade protège des parasites, et des pas différents évitent la diaphonie.

Les blindages : U slash U T P, aucun blindage ; F slash U T P, un feuillard global ; U slash F T P, un feuillard par paire ; S slash F T P, une tresse globale et un feuillard par paire.

La fibre : en mono-mode, le rayon va tout droit dans le guide d'onde ; en multi-mode, on exploite les reflets.

Les connecteurs : B N C pour le Thin Ethernet ; R J neuf, ou quatre P quatre C, pour le combiné ; R J onze, ou six P deux C, pour le téléphone ; R J quarante-cinq, ou huit P huit C, pour Ethernet ; et S C pour la fibre.

Le codage N R Z sur le R S deux cent trente-deux : zéro donne plus douze volts, un donne moins douze volts.

Et le codage Manchester : une transition à chaque bit, donc une horloge portée par le signal, mais un débit de symboles doublé.
