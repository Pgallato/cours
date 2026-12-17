---
name: quiz
description: Rédige ou révise les quiz du site Carnet (quiz « Vérifier sa compréhension » de fin de chapitre, séries et examen blanc de révision) selon les règles anti-devinette : chaque proposition justifiée et phrase à retenir, réservoir de plus de 4 propositions dont les mauvaises changent à chaque affichage, bonne réponse jamais seule à être longue, choix de la correction immédiate ou à la fin. À utiliser dès qu'on crée, complète ou relit un quiz (« fais le quiz du chapitre 3 », « /quiz reseaux », « revois les quiz de microprocesseurs »), y compris depuis /nouveau-cours et /ameliorer-cours.
argument-hint: <dossier-du-cours> [numéro de chapitre | thème | revision]
---

# Quiz du Carnet

Arguments : `$ARGUMENTS` = dossier du cours (obligatoire, sinon lister `src/content/cours/` et demander), puis éventuellement un chapitre (`NN`), un thème de la banque ou `revision` (chapitre de révision). Sans restriction : tous les quiz du cours.

Lire d'abord `CLAUDE.md` (sections « Quiz de fin de chapitre », « Quiz final de révision », « Révision ») : ce skill s'y ajoute. Format des questions : `src/lib/revision.ts` (`Question`) ; banques : `src/content/cours/<cours>/revision/comprehension.ts` (`verifier(theme)`) et `revision/donnees.ts` (`questions`, `quizDe(theme)`).

## Fonctions du composant

Le composant `Quiz` (`src/components/pedago/Quiz.astro`, `src/scripts/revision/quiz.ts`, `src/lib/revision.ts`) fournit :

- **Réservoir de propositions** : champ `affichees` (4 par défaut) ; à chaque affichage, « Recommencer » et « Refaire mes erreurs », toutes les bonnes sont montrées et complétées par des mauvaises tirées au hasard.
- **Mode de correction** : prop `correction="immediate" | "fin"` et case « Correction à la fin » dans l'en-tête ; en mode « fin », les réponses restent modifiables et le bouton « Corriger » n'est actif qu'une fois toutes les questions affichées répondues.
- **Annexe** : champ `annexe: {titre, lignes?, texte?, lien?}` (`lignes` = tableau dont la 1re ligne est l'en-tête, balisage court) affiché sous l'énoncé dans un bloc replié « Annexe : … » ; un générateur peut le renvoyer.
- **Contrôle** : `node scripts/auditer-quiz.mjs <cours>` vérifie les règles 1, 2 et 5 (réservoir, longueurs, Vrai/Faux, doublons, `pourquoi` et `retenir`) sur les banques et 20 tirages de chaque générateur ; le build affiche `[quiz]` pour un quiz non conforme.

## Règle 1 : plus de 4 propositions, les mauvaises changent à chaque fois

But : qu'on ne puisse pas réussir en mémorisant la position ou l'allure de la bonne réponse.

- Chaque QCM a un **réservoir d'au moins 6 propositions** dans `choix` (1 bonne + au moins 5 mauvaises ; viser 6 à 8 mauvaises pour les notions centrales). 4 sont affichées (`affichees` à laisser par défaut sauf raison).
- Question à plusieurs bonnes réponses (`bonne: [i, j]`) : au moins 3 mauvaises de plus que la place restante (ex. 2 bonnes → au moins 5 mauvaises, `affichees: 5` si besoin).
- Chaque mauvaise réponse doit être **plausible seule** : erreur classique de l'étudiant, confusion entre deux notions voisines du cours, inversion (cause/effet, émetteur/récepteur, ≤/<), mauvaise unité, valeur d'un cas voisin. Jamais d'absurde ni d'humour, jamais « Toutes les réponses » / « Aucune des réponses » (elles n'ont de sens qu'avec un ensemble fixe).
- Les mauvaises sont **indépendantes les unes des autres** : aucune ne doit se déduire d'une autre, ni n'avoir de sens que si une autre est affichée.
- Une bonne réponse par question (sauf `bonne` multiple voulue) : relire chaque mauvaise en se demandant si elle pourrait être défendue comme juste ; si oui, la réécrire.
- Vrai/faux (`choix: ['Vrai', 'Faux']`) : permis, sans en abuser — **au plus 1 ou 2 par quiz**, réservés aux affirmations qui testent vraiment un piège ou une idée reçue (« Un front descendant suffit à mémoriser D »). Exemptés du réservoir et de la règle 2 ; l'`explication` dit pourquoi l'affirmation est vraie ou fausse. Varier : ne pas avoir que des affirmations vraies (ou que des fausses) dans un même quiz.
- **Questions générées** (`tirage(...)`, `revision/generateurs.ts`) : les valeurs changent déjà à chaque tirage ; le générateur renvoie quand même au moins 6 propositions (leurres calculés à partir des erreurs typiques : oubli de retenue, octets inversés, mauvais signe…), dédoublonnées.
- Questions à `saisie` : non concernées (pas de propositions), mais prévoir toutes les écritures acceptées.

## Règle 2 : la bonne réponse n'est jamais la seule longue

But : qu'on ne puisse pas deviner « la plus longue, la plus nuancée, la plus précise ».

- Rédiger les propositions **dans le même moule** : même structure grammaticale, même niveau de détail, même ton. Si la bonne réponse a une justification (« 1 : la valeur a été mémorisée pendant… »), les mauvaises en ont une aussi, fausse mais crédible.
- Longueur : **au moins la moitié des mauvaises** fait au moins 85 % de la longueur de la bonne (texte visible, sans `` ` `` ni `**`), et **au moins deux** sont plus longues qu'elle. Ainsi, quel que soit le tirage de 3 mauvaises, la bonne a peu de chances d'être isolée.
- Préférer raccourcir la bonne réponse (le détail va dans `explication`) plutôt qu'allonger artificiellement les mauvaises.
- Autres indices à éliminer : seule proposition nuancée (« en général », « peut ») face à des absolus (« toujours », « jamais ») ; seule à reprendre un mot de l'énoncé ; seule au bon accord grammatical avec la question ; seule en `code` ou en formule.
- Contrôle mécanique avant de terminer : `node scripts/auditer-quiz.mjs <cours>` doit afficher « Aucun problème. ».

## Règle 3 : correction immédiate ou à la fin

- Quiz de fin de chapitre (« Vérifier sa compréhension ») et séries par thème : `correction` par défaut (immédiate), l'explication de chaque question aide à apprendre au fil de l'eau.
- Examen blanc et tout quiz qui simule une évaluation : `correction="fin"`.
- Dans tous les cas le lecteur peut changer le mode avec la case « Correction à la fin » ; la phrase d'introduction du quiz (dans `<HorsAudio>`) peut le rappeler pour l'examen blanc.

## Règle 4 : les données de référence sont fournies en annexe

But : une question doit se résoudre **dans le quiz**, sans retourner chercher une table dans le cours. On évalue le raisonnement, pas la capacité à retrouver une page.

- **Quand** : la réponse exige une donnée de consultation que le cours ne demande pas d'apprendre par cœur. Exemples : table des codes opératoires (« Désassembler `CD 79 75` »), table de la loi normale ou de Student, table ASCII, brochage d'un circuit, liste des registres et de leurs codes `rrr`, constantes physiques, formulaire, extrait de documentation ou de `man`.
- **Quand ne pas en mettre** : la donnée est elle-même l'objet de la question ou un « à retenir » du cours (ex. ports bien connus si le cours demande de les connaître, formule de la fiche récapitulative qu'on vérifie). En cas de doute, regarder si le cours la donne dans un tableau de référence (→ annexe) ou dans un encadré `À retenir` / la fiche récapitulative (→ pas d'annexe).
- **Contenu** : un **extrait** de la table du cours, aux mêmes valeurs et notations (le recopier depuis le chapitre, jamais de mémoire), avec un lien vers la section du chapitre. L'extrait ne doit **pas désigner la réponse** : il contient aussi les lignes qui correspondent aux mauvaises propositions (et quelques autres), pas seulement la ligne utile. Pour une question générée, l'annexe est calculée avec la question (lignes des valeurs tirées et des leurres).
- **Forme** : courte (5 à 12 lignes), repliée par défaut pour que le lecteur qui connaît la table s'en passe ; même annexe pour les questions d'un même thème quand c'est possible (une constante partagée dans la banque).

## Règle 5 : chaque réponse est justifiée, et la question se conclut par une phrase à retenir

But : que la correction apprenne quelque chose, même quand on a répondu juste ou au hasard ; le lecteur voit pourquoi **chacune** des propositions affichées est juste ou fausse.

- **`pourquoi`** (obligatoire pour tout QCM rédigé, Vrai/Faux compris) : un tableau d'**une justification par proposition, dans l'ordre de `choix`**, réservoir entier compris (les mauvaises non affichées aussi : elles peuvent sortir au tirage suivant). Le composant n'affiche, sous « Réponse par réponse », que celles des propositions montrées. Toute proposition ajoutée au réservoir reçoit sa justification dans le même geste.
- Contenu d'une justification : une phrase courte (≈ 10 à 25 mots) qui dit **ce que la proposition décrit vraiment** (« C9h, c'est `RET` », « Ce serait le cas en big-endian ») ou **l'erreur qu'elle commet** (inversion, notion voisine, mauvaise unité), avec la valeur juste quand elle éclaire. Pour la bonne réponse : pourquoi elle est juste, en une phrase. Ne pas recopier l'`explication`, ne pas citer une autre proposition par sa position ni supposer qu'elle est affichée.
- **`retenir`** (obligatoire pour toute question rédigée, `saisie` comprise) : une phrase très courte, la règle ou le fait à mémoriser (« IM 1 → CALL 38h : routine en 0038h. »), affichée en fin de correction. Pas une redite de l'énoncé.
- **Questions générées** (`tirage(...)`) : exemptées ; leur `explication` est calculée avec les valeurs tirées.
- Contrôle : `node scripts/auditer-quiz.mjs` signale « « pourquoi » manquant » et « « retenir » manquant », et un nombre de `pourquoi` différent du nombre de propositions.

## Contenu des questions (rappel de CLAUDE.md)

- Fin de chapitre : 6 à 9 questions de **compréhension** (raisonner sur un cas, prévoir un comportement, expliquer un « pourquoi », pièges), réponses tirées du chapitre uniquement ; pas une redite des définitions ni des questions de la révision ; questions générées avec `k ≥ 10`.
- Chaque question a une `explication` (en plus de `pourquoi` et `retenir`, règle 5) qui dit **pourquoi** la bonne est juste et, si utile, pourquoi le piège principal est faux — sans citer de proposition par sa position (« la réponse B ») puisque l'ordre et les mauvaises affichées changent.
- Balisage : `` `code` ``, `**gras**`, `$…$` seulement avec `<Quiz maths>` (antislashs doublés).
- Tout est rédigé par Claude : ce sont des ajouts (à signaler dans le compte rendu), jamais de contenu attribué au cours.

## Réviser des quiz existants

1. Lister les questions du périmètre (banques du cours) et, pour chacune, noter : taille du réservoir, longueurs des propositions, indices de devinette, donnée de référence nécessaire (annexe), mode de correction du `<Quiz>`.
2. Compléter les réservoirs, les `pourquoi` et les `retenir` (règle 5), et réécrire les propositions fautives **sans changer l'énoncé ni la bonne réponse sur le fond** (sauf erreur, à signaler).
3. Ne pas changer `titre` ni l'ensemble des questions d'un quiz sans raison : l'identifiant du quiz (meilleur score mémorisé) en dépend.

## Vérifications

- `npm run check` (0 erreur) puis `npm test`.
- `npm run build && npm run preview`, puis dans le navigateur intégré, sur une page touchée : « Recommencer » plusieurs fois (les mauvaises affichées changent, la bonne est toujours présente), puis cocher « Correction à la fin » (bouton « Corriger » inactif tant qu'il reste une question, correction de tout le quiz au clic, « Refaire mes erreurs » fonctionne).
- Formules dans un quiz `maths` : mesurer comme le demande CLAUDE.md.
- Les quiz ne sont pas lus dans la version audio : pas de `npm run audio` pour un changement limité aux banques de questions. Si un `.mdx` qui a un script audio change (même la phrase d'introduction d'un quiz), son script devient périmé : le relire, puis `node scripts/generer-audio.mjs --marquer <cours> --chapitre <slug>` (skill `script-audio`).

## Compte rendu

Nombre de questions créées / révisées par quiz, réservoirs complétés, `pourquoi` / `retenir` ajoutés, questions dont la bonne réponse était repérable (et ce qui a été changé), annexes ajoutées (ou à ajouter), mode de correction choisi pour chaque quiz, et toute erreur de fond repérée.
