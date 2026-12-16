---
source: e71fb94b7457f3e1ea033311468a06ceadface59
---

## Deux sources d’interruptions externes

Revenons au Z quatre-vingts : il possède deux entrées d'interruption externes, I N T et N M I.

Définition : l'entrée I N T. C'est une entrée active sur niveau bas, sur la broche 16. Elle est activée par un périphérique pour signaler qu'il désire qu'on s'occupe de lui. Le microprocesseur finit l'instruction en cours d'exécution, puis accepte le dialogue avec le périphérique, à condition qu'il ait été programmé pour accepter ces interruptions.

Définition : l'entrée N M I. C'est une entrée distincte, sur la broche 17, active sur front descendant. Elle est plus prioritaire que I N T, et elle ne peut pas être refusée. Elle débranche le CPU à l'adresse zéro zéro six six hexa. Le PC est sauvegardé automatiquement, et la sortie d'interruption ramène le PC à l'endroit où il avait été sauvegardé.

## Prise en compte de INT/ : le mode 1 || Prise en compte de I N T barre : le mode 1

Le Z quatre-vingts a plusieurs façons de répondre à I N T barre. Le mode 1, choisi par l'instruction I M 1, est très classique : en cas d'interruption, le Z quatre-vingts finit l'instruction en cours, puis exécute l'équivalent d'un CALL à l'adresse trois huit hexa.

À retenir : en mode 1, il faut donc placer le code de traitement de l'événement à l'adresse mémoire trois huit hexa.

## Exemple : analyser un programme

Le programme étudié dans cette partie est écrit en trois blocs, placés à des adresses différentes par la directive ORG, pour origine. Le premier bloc, en zéro, est le saut de démarrage. Le deuxième, en trois huit hexa, est la routine d'interruption. Le troisième, en cent hexa, est le programme principal. Le programme utilise aussi la directive D B, pour define byte, qui range un octet de donnée en mémoire.

Voici l'idée de chaque bloc. Le saut de démarrage envoie simplement au programme principal, en cent hexa. La routine d'interruption, nommée IT MODE 1, lit le port d'entrée zéro un, recopie la valeur lue sur le port de sortie zéro deux, ré-autorise les interruptions, puis revient par RETI. Le programme principal commence par sauter par-dessus un petit tableau de cinq octets, de zéro A à zéro E hexa. Il charge ensuite 5 dans D, qui sert de compteur, et l'adresse du tableau dans B C, qui sert de pointeur. Puis une boucle lit l'octet pointé par B C, l'envoie sur le port zéro deux, avance le pointeur, décrémente le compteur, et recommence tant que le compteur n'est pas nul. Après la boucle, le programme choisit le mode d'interruption 1, autorise les interruptions, et boucle indéfiniment sur lui-même.

Le cours donne ensuite l'explication du code, avec le programme assemblé. Le saut de démarrage occupe les adresses zéro à deux : au reset, le PC vaut zéro, et on saute au programme principal. La routine commence en trois huit hexa et se termine en trois E. Dans le programme principal, le saut par-dessus le tableau est en cent hexa, le tableau occupe les adresses cent trois à cent sept, la boucle commence en cent D, et l'attente infinie est en cent dix-huit hexa. Lire l'octet pointé par B C, c'est de l'adressage indirect ; et c'est la décrémentation de D qui met à jour l'indicateur Z, testé par le saut conditionnel.

Au démarrage, le programme principal envoie donc successivement les cinq octets zéro A, zéro B, zéro C, zéro D et zéro E hexa sur le port de sortie zéro deux : c'est une boucle de cinq tours, avec D comme compteur et B C comme pointeur, en adressage indirect par registre.

Ensuite, il passe en mode d'interruption 1, autorise les interruptions, et tourne indéfiniment sur sa boucle d'attente. Il ne fait plus rien d'autre qu'attendre.

À chaque interruption I N T, le Z quatre-vingts termine le saut en cours, empile l'adresse de retour, cent dix-huit hexa, et saute en trois huit hexa. La routine lit le port d'entrée zéro un et recopie la valeur lue sur le port de sortie zéro deux. Elle ré-autorise les interruptions, que le Z quatre-vingts a interdites en acceptant l'interruption, et revient par RETI dans la boucle d'attente.

En résumé : le programme affiche une séquence de cinq valeurs sur le port zéro deux, puis recopie le port zéro un sur le port zéro deux chaque fois qu'un périphérique demande une interruption. Il n'initialise pas le S P : la pile est là où le Z quatre-vingts l'a laissée au reset, en F F F F hexa, la valeur par défaut retenue au chapitre précédent.

Une animation permet de dérouler ce programme pas à pas et de déclencher soi-même une interruption, pour voir la pile, le saut en trois huit hexa et les ports d'entrée et de sortie évoluer.

## Précautions dans les routines d’interruption

Il y a quatre précautions à prendre.

Première précaution : interdire les interruptions au début de la routine, avec D I ; le Z quatre-vingts le fait automatiquement. On évite ainsi d'être ré-interrompu pendant le traitement d'une interruption.

Deuxième précaution : ré-autoriser les interruptions à la fin de la routine, avec E I, sinon plus aucune interruption n'est prise en compte.

Troisième précaution : sauvegarder le contexte, c'est-à-dire les registres qui vont être modifiés dans la routine, en utilisant la pile.

Quatrième précaution : restituer le contexte après le traitement de l'interruption, pour que le programme principal retrouve ses registres tels qu'ils étaient avant l'interruption.

## Exemple de routine d’interruption

La routine d'exemple de cette partie applique ces quatre précautions. Elle commence par D I, qui est fait par le Z quatre-vingts. Elle sauvegarde le contexte en empilant la paire B C, puis la paire A F. Elle fait ensuite son traitement : elle charge cinq cinq hexa dans A, zéro un dans C, et envoie A sur le port dont le numéro est dans C. Puis elle restitue le contexte en dépilant A F, puis B C. Enfin, elle ré-autorise les interruptions avec E I, et revient par RETI.

Attention à l'ordre de restitution. Les registres sont restitués dans l'ordre inverse de leur sauvegarde, puisque la pile est une structure LIFO : la dernière paire empilée, A F, est la première dépilée. Sur le Z quatre-vingts, PUSH et POP travaillent toujours sur une paire de registres, comme B C, D E, H L ou A F : pour sauvegarder C et A, on empile donc B C et A F.

## Fiche récapitulative

À retenir.

I N T est une demande d'un périphérique, masquable : elle est acceptée en fin d'instruction si les interruptions sont autorisées, par E I.

N M I est plus prioritaire que I N T et ne peut pas être refusée ; elle saute en zéro zéro six six hexa, et le PC est sauvegardé automatiquement.

Le mode 1, choisi par I M 1 : en cas d'interruption, le processeur finit l'instruction en cours, puis fait l'équivalent d'un CALL en trois huit hexa ; la routine se place donc en trois huit hexa.

Une routine d'interruption suit ce plan : D I, automatique ; sauvegarde du contexte avec PUSH ; traitement ; restitution en ordre inverse avec POP ; puis E I ; puis RETI.
