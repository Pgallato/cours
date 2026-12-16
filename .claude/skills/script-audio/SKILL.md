---
name: script-audio
description: Rédige ou met à jour le script parlé d'un chapitre du site Carnet (src/content/cours/<cours>/audio/NN-slug.md), le texte que lit la voix de synthèse dans « Écouter ce chapitre » — même ordre que la page, rien d'omis, formulé comme un enseignant le dirait à l'oral. À utiliser dès qu'un chapitre qui a (ou doit avoir) une piste audio est créé ou modifié (« refais l'audio du chapitre 3 », « /script-audio reseaux 04 »), y compris depuis /nouveau-cours, /ameliorer-cours et /quiz.
argument-hint: <dossier-du-cours> [numéro de chapitre]
---

# Script audio d'un chapitre

Arguments : `$ARGUMENTS` = dossier du cours, puis éventuellement un numéro de chapitre `NN` (sinon : tous les chapitres du cours dont le script manque ou est périmé, voir « Contrôle »).

La voix de synthèse ne lit **pas** la page : elle lit un script rédigé, `src/content/cours/<cours>/audio/<NN-slug>.md` (même nom que le `.mdx`, extension `.md`). L'auditeur doit pouvoir **suivre la page en même temps** ou **écouter sans la page** : le script reprend tout le chapitre, dans le même ordre, avec les mots qu'un enseignant emploierait en le lisant à voix haute. Exemple de référence : `src/content/cours/integrales/audio/01-l-idee-aire-et-sommes-de-riemann.md`.

## Format

```
---
source: <sha1 du fichier .mdx au moment de la rédaction>
---

## Titre exact de la première section

Paragraphe. Paragraphe.

### Sous-partie éventuelle

Paragraphe…
```

- `source` : `sha1sum src/content/cours/<cours>/<NN-slug>.mdx | cut -c1-40`, ou `node scripts/generer-audio.mjs --marquer <cours> <slug>` après relecture. Le générateur **refuse** un script dont `source` ne correspond plus au `.mdx` (chapitre modifié depuis) : il faut alors relire le script, le mettre à jour, puis le marquer.
- `## …` : **recopier exactement** le texte du `##` du MDX (même ponctuation, mêmes apostrophes, sans le balisage `**`/`$`). Il sert à la synchronisation (section surlignée pendant la lecture, bouton « écouter d'ici ») et il est lu à voix haute. Toutes les sections `##` du chapitre apparaissent, dans l'ordre, **sauf** la section du quiz (« Vérifier sa compréhension », « Vérifier ») qu'on omet entièrement. Le générateur échoue si un `##` du script n'existe pas dans la page.
- Titre mal prononçable (« Z80 », « µP », « INT/ », chiffres romains, formule) : `## Titre exact || titre tel qu'il doit être dit` (ex. `## Le Z80 || Le Z quatre-vingts`). La partie avant `||` sert à la synchronisation, la partie après est lue. Même syntaxe possible pour `###`.
- `###` : lu comme un sous-titre, non synchronisé. Facultatif (reprendre ceux du MDX quand ils structurent l'écoute).
- Le reste : texte brut, paragraphes séparés par une ligne vide. **Aucun autre balisage** (ni `**`, ni `$`, ni listes à puces, ni liens) : tout ce qui est écrit est prononcé. L'annonce « Chapitre N. Titre. » est ajoutée par le générateur : ne pas l'écrire.
- Pas de script = pas de piste. On n'écrit pas de script pour un chapitre purement interactif (quiz, flashcards, entraînement à questions générées) ou purement composé de tables (tables des lois), ni pour un chapitre `audio: false`.

## Règles de rédaction

### Rien d'omis, rien d'ajouté
- Chaque paragraphe, définition, théorème, propriété, remarque, avertissement, exemple, exercice et la fiche récapitulative est repris, **dans l'ordre de la page**. Annoncer le type de bloc naturellement : « Définition : … », « Attention : … », « Un exemple : … », « Remarque : … ».
- Les blocs repliés (« Détail du calcul », « Démonstration », corrections) sont repris aussi, mais résumés à ce qui se suit à l'oral (voir Calculs).
- N'ajouter **aucun fait** absent du chapitre. Reformuler, oui ; enrichir, non. Les passages `FOND ?` sont lus tels que le cours les donne ; une erreur que tu repères en rédigeant est signalée dans le compte rendu, pas corrigée.
- Les `<Todo>` visibles (énoncé manquant) : une phrase courte (« L'énoncé de cette question manque dans les notes. »).
- `<HorsAudio>` : n'a plus d'effet sur l'audio. Son contenu (souvent la phrase d'introduction d'un quiz ou un mode d'emploi d'outil interactif) est omis s'il ne concerne que l'écran.

### Formules : les dire, pas les épeler
- Comme au tableau : « f de x égale x au carré », « la somme, pour k allant de 1 à n, de f de x k », « l'intégrale de a à b de f de x d x », « un sur n », « racine de deux », « e puissance moins lambda t », « x indice k » (ou « x k » quand c'est clair), « la probabilité de A sachant B », « l'espérance de X ».
- Formule longue : annoncer d'abord ce qu'elle exprime, puis la dire par morceaux en nommant les parties (« le pas, b moins a sur n, multiplié par la somme des hauteurs… »). Une égalité en plusieurs étapes : dire l'idée de chaque étape et le résultat, pas chaque ligne.
- Une même formule répétée juste après (« c'est-à-dire… ») : ne la dire qu'une fois.

### Calculs et valeurs
- Calcul numérique long ou suite d'opérations : dire la méthode et le résultat (« on additionne les quatre hauteurs et on multiplie par le pas : on trouve 2,25 »). Les résultats d'exemples se disent toujours.
- Décimales à la française (« 0,47 », la voix dit « virgule ») ; arrondir dans le texte parlé quand la précision n'apporte rien à l'oreille, sauf si la valeur exacte est le propos.
- Tableau de valeurs (table de loi, série statistique, conversions) : dire ce qu'il contient, comment il se lit, la tendance et une ou deux valeurs clés ; ne pas le dicter.
- Tableau explicatif (comparaison, correspondances, propriétés) : le lire ligne par ligne en **phrases** (« Le hub répète la trame sur tous les ports ; le switch ne l'envoie qu'au port du destinataire. »).

### Figures, animations, code
- Figure ou schéma : une ou deux phrases sur ce qu'il **montre** (ce que l'œil doit retenir), formulées pour marcher avec ou sans la page (« La figure de cette partie montre… », « Sur le schéma, on voit… »). Ne pas décrire les couleurs ni la mise en page.
- Animation : dire ce qu'elle permet d'explorer en une phrase, puis reprendre les remarques « À observer » du cours comme des constats.
- Code, commandes, fichiers de configuration : dire ce que fait la commande ou le fichier, lire les commandes courtes comme on les dicterait (« la commande l s tiret l »), résumer les longues (« un script de cinq lignes qui parcourt les fichiers et affiche leur taille »). Jamais de dictée de symboles ligne à ligne.
- Diagramme d'échange (trames, paquets) : raconter l'échange dans l'ordre (« le client envoie un SYN, le serveur répond SYN-ACK… »).

### Exercices et sujets
- Lire l'énoncé (avec son niveau : « de niveau facile / moyen / difficile »), puis « Mettez sur pause pour chercher. »
- Puis **la méthode** : comment on attaque, quelles propriétés on utilise, dans quel ordre.
- Puis la correction **quand elle se suit à l'oral** (raisonnement court, peu de calcul, résultat clé) ; sinon seulement le résultat final (« on trouve un demi »). En maths, on privilégie la méthode et le résultat ; en réseau ou système, la correction complète passe souvent bien (« il faut un masque en slash 26, car… »).
- Questions sans correction dans le cours : énoncé puis méthode seulement si le cours la donne ; sinon, énoncé seul.

### Pour l'oreille
- Phrases courtes, une idée par phrase ; des transitions (« Voyons maintenant… », « Deuxième point… ») là où la page s'appuie sur la mise en forme (listes, colonnes).
- Jamais « ci-dessous », « ci-contre », « cliquez », « voir le tableau », « survolez ».
- Écrire en toutes lettres ce que la voix risque de mal lire : sigles qui se prononcent lettre par lettre quand l'usage le veut (« T C P » se lit bien, mais écrire « un octet » plutôt que « 1 o »), hexadécimal (« trois E hexa », « zéro F F F hexa »), binaire (« un zéro un un »), unités (« kilo-octets », « mégahertz », « millisecondes »), symboles (« supérieur ou égal », « pour cent », « slash 24 »), chiffres romains, « Z80 » → « Z quatre-vingts », intervalles (« de zéro à un »), puissances de dix.
- Pas d'émojis ni de caractères décoratifs (●○○ → « niveau facile »).

## Procédure

1. Lire le chapitre `.mdx` en entier (y compris les solutions repliées et les légendes de figures).
2. Rédiger le script section par section, en suivant la page.
3. Calculer `source` (sha1 du `.mdx`).
4. Relire le script **à voix haute dans sa tête** : est-ce qu'un étudiant qui ferme les yeux comprend tout ? est-ce que rien de la page ne manque ?
5. Contrôle : `node scripts/generer-audio.mjs --apercu <cours> --chapitre <slug>` (affiche le texte lu et signale un `##` absent de la page ou un `source` périmé ; nécessite un `npm run build` récent).
6. La génération des pistes (`npm run audio`) se fait **après** que l'utilisateur a tranché les points `FOND ?` de la session.

## Contrôle d'un cours entier

`node scripts/generer-audio.mjs --apercu <cours>` liste les chapitres sans script et ceux dont le script est périmé (le `.mdx` a changé depuis `source`). Pour un script périmé : `git diff` du `.mdx` depuis le commit où le script a été marqué, reporter les changements dans le script, puis `--marquer`.
