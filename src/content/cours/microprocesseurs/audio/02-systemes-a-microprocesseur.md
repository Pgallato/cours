---
source: ce6b171f04b5275918b50c3b9e241f610839ab37
---

## Des microprocesseurs partout

Les systèmes à microprocesseur sont omniprésents : montres et téléphones connectés, ampoules connectées, cafetières, ordinateurs portables, téléviseurs, baladeurs, voitures, lave-linge, tablettes, box internet, ou encore tondeuses robots.

Un exemple : l'électronique d'une voiture. Une voiture embarque par exemple un boîtier de servitude intelligent, le B S I. C'est une carte électronique organisée autour d'un microcontrôleur, qui dialogue avec les autres calculateurs par plusieurs réseaux. Le réseau LIN relie par exemple les essuie-glaces avant et arrière. Le réseau CAN haute vitesse, ou réseau moteur, relie la suspension pilotée, l'ABS et l'ESP, la boîte automatique, l'injection, la direction assistée et la détection de sous-gonflage. Enfin, le réseau CAN basse vitesse, ou réseau confort, relie l'autoradio, la climatisation, les portes conducteur et passager, l'aide au stationnement, l'écran multifonction et le chargeur CD.

## Architecture matérielle typique

Un système à microprocesseur s'organise autour du microprocesseur. Celui-ci reçoit une alimentation, en anglais supply voltage, une horloge, ou clock, un signal de réinitialisation, ou reset, et des demandes d'interruption, ou interrupt.

Il dialogue avec trois sortes de composants. D'abord la mémoire programme, qui contient les instructions. Ensuite la mémoire de données. Enfin les périphériques, qui gèrent les entrées et les sorties, et qui peuvent à leur tour émettre des interruptions vers le microprocesseur.

Un décodeur d'adresses, placé entre le microprocesseur et ces composants, sélectionne celui auquel s'adresse chaque accès.

La figure de cette partie résume cette architecture : le microprocesseur, avec ses entrées d'alimentation, d'horloge, de reset et d'interruption, est relié à la mémoire programme et, par le décodeur d'adresses, à la mémoire de données et aux périphériques ; les périphériques communiquent avec l'extérieur et renvoient des interruptions au microprocesseur.

## Le décodage d’adresses

Définition : le décodage d'adresses consiste à générer, à partir du bus d'adresses, un signal de sélection de boîtier, appelé C S barre, pour chip select, pour chaque composant du système. Il fait correspondre l'adresse locale d'un composant à une adresse du processeur.

Dans l'exemple du cours, le processeur a un bus d'adresses de 16 bits, de A quinze à A zéro. Les quatre bits de poids fort, de A quinze à A douze, entrent dans un décodeur dont chaque sortie sélectionne un composant. Les douze autres bits, de A onze à A zéro, sont reliés directement à tous les composants.

La sortie zéro du décodeur active C S un et sélectionne la ROM, pour les adresses processeur de zéro zéro zéro zéro à zéro F F F hexa. La sortie un active C S deux et sélectionne la RAM, pour les adresses de un zéro zéro zéro à un F F F hexa. La sortie deux active C S trois et sélectionne le circuit d'entrées-sorties, aux adresses deux zéro zéro zéro, deux zéro zéro deux, deux zéro zéro quatre hexa, et ainsi de suite.

Vues de l'intérieur de chaque composant, la ROM et la RAM occupent toutes les deux les mêmes adresses locales, de zéro zéro zéro zéro à zéro F F F hexa : c'est le décodeur qui les place à des endroits différents de l'espace du processeur. Le circuit d'entrées-sorties, lui, n'est accessible qu'aux adresses paires, celles pour lesquelles A zéro vaut 0.

La figure de cette partie montre ce montage : les bits A quinze à A douze choisissent le composant, et les bits A onze à A zéro donnent l'adresse locale à l'intérieur du composant.

## Le microprocesseur et ses bus

Définition : le microprocesseur, en anglais microprocessor unit, M P U, est un circuit intégré qui réunit les fonctions de l'unité centrale de traitement d'un ordinateur, le CPU, pour Central Processing Unit.

Il contient une unité arithmétique et logique, l'ALU, un ensemble de registres, en anglais register array, et une section de contrôle et de synchronisation, control and timing section. Il communique avec l'extérieur par trois bus.

Le bus de données, ou data bus, est bidirectionnel. Ses sorties sont à trois états, tri-state en anglais, ce qui permet à une même broche d'être tantôt une sortie, validée par le signal Output Enable, tantôt une entrée.

Le bus d'adresses, ou address bus, est unidirectionnel.

Le bus de contrôle, ou control bus, transporte des signaux de synchronisation, en entrée ou en sortie, qui coordonnent le processeur avec les autres composants, comme les mémoires ou les entrées.

La figure de cette partie montre une broche d'entrée-sortie bidirectionnelle : un tampon de sortie trois états, commandé par Output Enable, envoie la donnée vers la broche, et un tampon d'entrée ramène le niveau de la broche vers l'intérieur du circuit.

## Classification des microprocesseurs

On classe d'abord les microprocesseurs selon la taille de leur bus de données : on parle de microprocesseurs 8 bits, 16 bits, 32 bits, et ainsi de suite.

On les distingue ensuite selon leur jeu d'instructions.

Définition : un processeur RISC, pour Reduced Instruction Set Computer, utilise des modes d'adressage simples et un jeu d'instructions réduit : 35 instructions pour le PIC 16 F. Cette simplicité le rend idéal pour le pipeline.

Définition : un processeur CISC, pour Complex Instruction Set Computer, dispose d'un jeu d'instructions très complet, 158 instructions pour le Z quatre-vingts, et de modes d'adressage complexes. Ses instructions ont donc un temps d'exécution variable.

## Fiche récapitulative

À retenir.

Un système, c'est un microprocesseur avec son horloge, son reset, son alimentation et ses interruptions ; une mémoire programme, une mémoire de données et des périphériques d'entrées-sorties ; et un décodeur d'adresses.

Pour le décodage, les bits de poids fort de l'adresse génèrent un C S barre par composant, et les bits de poids faible donnent l'adresse locale.

Pour les bus : le bus de données est bidirectionnel et trois états, le bus d'adresses est unidirectionnel, et le bus de contrôle sert à la synchronisation.

Enfin, RISC et CISC. Un RISC a peu d'instructions et un adressage simple, adapté au pipeline : 35 instructions pour le PIC 16 F. Un CISC a un jeu complet et un adressage complexe, avec un temps d'exécution variable : 158 instructions pour le Z quatre-vingts.
