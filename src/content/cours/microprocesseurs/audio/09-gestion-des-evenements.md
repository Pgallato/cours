---
source: 5c83bf83984ca4de0627c0d54fde94d88098bd25
---

Un microprocesseur doit s'occuper de ses périphériques au bon moment : quand une touche est appuyée, quand une donnée est arrivée, quand un compteur a débordé. Il existe deux manières de s'en apercevoir : aller voir régulièrement, c'est la scrutation, ou être prévenu, c'est l'interruption.

## Le polling (sondage, scrutation)

Définition : le polling. On teste l'état des périphériques, parfois à intervalle de temps constant, par exemple toutes les millisecondes. À travers un multiplexeur, le microprocesseur choisit à tour de rôle d'interroger un périphérique, pour savoir s'il faut s'en occuper. Pour cela, il stoppe le programme en cours de traitement, puis il y revient.

Inconvénient : le polling fait perdre du temps au microprocesseur, et il n'a pas de notion de priorité. Ce n'est pas une bonne solution.

La figure de cette partie montre un exemple de polling. L'unité centrale est reliée par les bus d'adresse, de données et de commande à la RAM, à la ROM et à plusieurs ports d'entrées-sorties, chacun relié à un périphérique. Chaque périphérique a une sortie « prêt », reliée à un multiplexeur : l'unité centrale choisit quelle entrée du multiplexeur lire, et interroge ainsi les périphériques l'un après l'autre.

## L’interruption

Définition : l'interruption, notée I T. Cette fois, c'est le périphérique qui avertit le microprocesseur. L'événement a un effet perturbateur : quand il reçoit le signal, le microprocesseur répond au besoin du périphérique en trois temps. Il arrête le programme en cours. Il exécute un programme spécifique au périphérique. Puis il retourne au programme principal.

À retenir : l'interruption offre la possibilité de priorités, et ne fait pas perdre de temps au microprocesseur. C'est la bonne solution.

Il existe deux types d'interruptions. Les interruptions logicielles, ou trappes, se produisent à la demande du microprocesseur lui-même, par exemple lors d'une division par zéro. Les interruptions matérielles se produisent à la demande de périphériques internes ou externes.

## Masquable ou non ?

Définition : une interruption masquable est une interruption qu'on a la possibilité de ne pas prendre en compte. Des registres permettent de décider quelles interruptions seront autorisées.

Définition : une interruption non masquable est impossible à ignorer. Elle possède souvent une priorité élevée ; c'est par exemple le cas du reset.

Sur un système plus complet, les lignes de requête d'interruption des périphériques ne vont pas directement au microprocesseur. Elles passent par un contrôleur d'interruptions, appelé PIC, pour Programmable Interrupt Controller. Ce contrôleur transmet la demande au microprocesseur sur son entrée I N T R, et reçoit en retour l'accusé de réception, I N T A barre. La figure de cette partie montre ce montage : les lignes de requête partent de chaque périphérique et arrivent au contrôleur, qui dialogue seul avec l'unité centrale.

## Exemple : les interruptions d’un PIC

Sur un microcontrôleur PIC, les registres spéciaux INTCON, PIE 1, PIE 2, PIR 1, PIR 2 et IOCB gèrent les interruptions. Il y a de nombreuses sources : l'EEPROM, l'oscillateur, le convertisseur analogique-numérique, l'USART, le module MSSP, les modules CCP, les timers 0, 1 et 2, les comparateurs analogiques, les broches R A zéro et R B zéro, et le changement d'état du port B.

Chaque source possède deux bits. D'abord un flag d'interruption, dont le nom se termine par I F, par exemple T M R 1 I F : il est mis à 1 quand l'événement se produit. Ensuite un bit de masquage, dont le nom se termine par I E, par exemple T M R 1 I E : il autorise ou non cette source.

Les demandes autorisées des périphériques passent ensuite par l'autorisation générale des périphériques, le bit P E I E, puis toutes passent par l'autorisation globale, le bit G I E, avant d'arriver au CPU sous la forme d'un signal Interrupt. Une interruption autorisée peut aussi réveiller le CPU, en anglais waking up.

La figure de cette partie montre cette chaîne d'autorisation de façon simplifiée. Trois sources, le timer 1, le convertisseur et l'USART, positionnent chacune leur flag, qui passe par un interrupteur commandé par son bit de masquage. Les sorties sont réunies et passent par l'interrupteur P E I E, puis par l'interrupteur global G I E, qui reçoit aussi le timer 0 autorisé par son propre bit ; la sortie est le signal d'interruption vers le CPU.

## Que se passe-t-il si une interruption est détectée ?

L'interruption survient à un endroit inconnu du programme principal. Le microprocesseur part alors exécuter la routine d'interruption, dont l'adresse est le vecteur d'interruption. Puis l'instruction de retour, en fin de routine, le ramène à l'endroit où il avait été interrompu.

En cas d'interruption, trois choses se passent. Un : le microprocesseur finit l'instruction en cours. Deux : il insère dans le programme une instruction d'appel, de type CALL, du sous-programme qui traite l'interruption. Trois : l'adresse de ce sous-programme, la routine, s'appelle un vecteur d'interruption.

## Les vecteurs d’interruption

On associe à chaque interruption une zone de la mémoire programme, l'I S R, pour Interrupt Service Routine, routine de service d'interruption. Les adresses de ces zones forment la table des vecteurs.

Un exemple : la table des vecteurs du 68 H C 908. Chaque source y a un flag, un bit de masque, un flag dans le registre d'interruption, une priorité, où zéro est la plus haute, et une adresse de vecteur sur deux octets. L'instruction S W I est une interruption logicielle.

La table compte dix-huit lignes, rangées par priorité. Le reset et l'instruction S W I ont la priorité zéro, sans flag ni masque ; leurs vecteurs sont tout en haut de la mémoire, en F F F E et F F F F hexa pour le reset, puis en F F F C et F F F D pour S W I. Viennent ensuite, avec des priorités de 1 à 16, la broche I R Q barre, la PLL, les canaux et débordements des deux timers, la liaison SPI, la liaison série SCI, la broche clavier, la fin de conversion analogique-numérique et la base de temps. Chaque nouvelle source prend la paire d'adresses juste en dessous de la précédente, jusqu'à F F D C et F F D D hexa pour la base de temps, de priorité 16.

## Vecteurs des PIC et du Z80 || Vecteurs des PIC et du Z quatre-vingts

Voici les vecteurs de trois familles. Sur le PIC 18 F, le reset à la mise sous tension est en zéro, l'interruption haute priorité en zéro zéro zéro huit hexa, et l'interruption basse priorité en zéro zéro un huit hexa. Sur le PIC 16 F, le reset est en zéro, et l'interruption en zéro zéro zéro quatre hexa. Sur le Z quatre-vingts, le RESET est en zéro, I N T en zéro zéro trois huit hexa, et N M I en zéro zéro six six hexa.

Un exemple : les cartes mémoire programme du PIC 16 F 877 et du PIC 18 F 4520.

Le PIC 16 F 877 a un compteur programme de 13 bits, et une pile à 8 niveaux, utilisée par les instructions CALL, RETURN, RETFIE et RET L W. Son vecteur de reset est en zéro, et son vecteur d'interruption en zéro zéro zéro quatre hexa. La mémoire programme interne est ensuite découpée en quatre pages : la page zéro jusqu'à zéro sept F F hexa, la page un de zéro huit zéro zéro à zéro F F F, la page deux de un zéro zéro zéro à un sept F F, et la page trois de un huit zéro zéro à un F F F hexa.

Le PIC 18 F 4520 a un compteur programme de 21 bits, et une pile à 31 niveaux, utilisée par CALL, R CALL, RETURN, RETFIE et RET L W. Son vecteur de reset est en zéro, son vecteur d'interruption haute priorité en zéro zéro zéro huit hexa, et son vecteur d'interruption basse priorité en zéro zéro un huit hexa. La mémoire programme interne s'arrête à trois F F F hexa ou à sept F F F hexa selon le modèle ; au-delà, et jusqu'à un F F F F F hexa, l'espace d'adressage se lit comme des zéros.

## Exceptions et interruptions du STM32

Sur un STM32, à cœur ARM Cortex M, les exceptions et les interruptions ont chacune un numéro, une priorité et une adresse de vecteur.

L'exception numéro 1 est le reset, de priorité moins 3, la plus haute, avec son vecteur en zéro x quatre. L'exception 2 est la N M I, de priorité moins 2, vecteur en zéro x huit. L'exception 3 est HardFault, de priorité moins 1, vecteur en zéro x C. Les exceptions 11, SVCall, 14, PendSV, et 15, SysTick, ont une priorité configurable, avec des vecteurs en deux C, trois huit et trois C hexa. Les autres numéros jusqu'à 15 sont réservés. À partir du numéro 16 viennent les interruptions des périphériques, les I R Q, numérotées à partir de zéro, de priorité configurable, avec des vecteurs à partir de quatre zéro hexa.

Le niveau de priorité des interruptions est programmable de 0 à 192. Les gestionnaires d'exceptions des interruptions sont les I S R, les routines de service d'interruption.

## Fiche récapitulative

À retenir.

Le polling : le microprocesseur interroge les périphériques à tour de rôle ; il perd du temps et n'a pas de priorité.

L'interruption : le périphérique prévient le microprocesseur ; les priorités sont possibles, sans perte de temps. Elle est logicielle, c'est une trappe, comme la division par zéro, ou matérielle.

Une interruption masquable peut être ignorée, grâce aux bits d'autorisation : les bits en I E, P E I E et G I E sur un PIC. Une interruption non masquable est toujours prise en compte, avec une priorité élevée.

Le déroulement : le microprocesseur finit l'instruction en cours, appelle la routine comme avec un CALL, puis revient au programme interrompu.

Le vecteur est l'adresse de la routine, l'I S R. Sur le Z quatre-vingts : RESET en zéro, I N T en zéro zéro trois huit hexa, N M I en zéro zéro six six hexa. Sur le PIC 16 F : l'interruption en zéro zéro zéro quatre hexa.
