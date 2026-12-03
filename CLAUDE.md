# CLAUDE.md — Carnet (site de révision ING1)

Site **100 % statique** de fiches de révision. Astro 7 + MDX, Tailwind v4, KaTeX, Pagefind, hébergé sur Netlify (déploiement sur tag Git).

## Commandes

- `npm run dev` — serveur de dev (la recherche n'y fonctionne pas : index généré au build)
- `npm run build` — `astro build` puis `pagefind --site dist`
- `npm run preview` — sert `dist/` (tester la recherche ici)
- `npm run check` — types + schéma de contenu (doit rester à 0 erreur)
- `npm test` — build + vérification des liens/ancres internes (`scripts/verifier-liens.mjs`)
- `npm run audio` — (re)génère la version audio des chapitres modifiés (voir « Version audio »)
- `docker build -t carnet . && docker run -p 8080:80 carnet`

## Architecture

```
src/
  content.config.ts         schéma des collections « cours » et « chapitres » (zod)
  content/cours/<cours>/    UN DOSSIER PAR COURS
    _cours.json             métadonnées (titre, matiere, semestre, description, [teinte, brouillon, horsProgramme])
    NN-titre.mdx            un chapitre par fichier ; NN = ordre, le reste = slug d'URL
  content/_template/        gabarit à copier (hors collection, jamais publié)
  lib/cours.ts              tousLesCours() : assemble cours + chapitres triés, slugs, durées, teinte
  lib/rehype-tableaux.mjs   plugin rehype (astro.config) : data-label + classe mobile des tableaux
  pages/index.astro         catalogue (filtres matière/semestre, reprise, favoris, avancement) + section « Hors programme »
  components/CarteCours.astro  carte d'un cours du catalogue (style Seyès, ou papier millimétré si hors programme)
  pages/cours/[cours]/index.astro        sommaire d'un cours
  pages/cours/[cours]/[chapitre].astro   page chapitre (plan latéral/tiroir, sommaire, préc./suiv., fil d'Ariane)
                                         plan et sommaire masquables sur grand écran (rail étroit, choix sous « carnet:panneaux »)
  components/pedago/        composants MDX ; index.ts = carte injectée dans <Content components>
  components/layout/Recherche.astro      modale Pagefind (Ctrl/⌘+K, « / »)
  scripts/suivi.ts          localStorage « carnet:suivi:v1 » : vus, favoris, positions (reprise)
  scripts/animations/       animations SVG en TS ; index.ts = registre (imports dynamiques)
  styles/global.css         jetons de couleur (clair/sombre), prose, blocs, impression
  scripts/pwa.ts            enregistrement du service worker + bouton « Installer »
  lib/pistes-audio.json     liste générée des chapitres qui ont une version audio (npm run audio)
  scripts/suggestion.ts     « Proposer une modification » : issue GitHub pré-remplie (bouton d'en-tête, crayon par ## , bulle sur sélection) — sans backend
public/manifest.webmanifest, icon-*.png, apple-touch-icon.png   PWA (icônes : lettre « c » Fraunces sur réglure)
scripts/generer-sw.mjs      génère dist/sw.js après le build (précache de tout le site, version = hash du contenu)
scripts/verifier-liens.mjs  contrôle des liens/ancres internes
scripts/generer-audio.mjs   version audio des chapitres (npm run audio) → public/audio/<cours>/<slug>.mp3
```

URL : `/cours/<dossier>/<fichier-sans-NN>/` (trailing slash obligatoire, `trailingSlash: 'always'`).

## Règle d'or : ajouter un cours = ajouter un dossier

Ne jamais modifier pages/lib/composants pour ajouter du contenu. Procédure :

1. `cp -r src/content/_template src/content/cours/<nom-dossier>` (minuscules, tirets, sans accents)
2. Remplir `_cours.json` (mettre `"brouillon": false`)
3. Un fichier `NN-titre.mdx` par chapitre ; frontmatter : `titre`, `resume`, `tags`, `sources` (n° de pages photo) ; `duree`/`ordre` facultatifs
4. `npm run check && npm test`
5. Si le cours a une version audio (`public/audio/<cours>/`) ou doit en avoir une : `npm run audio [-- <cours>]`

## Cours hors programme

Un cours qui ne correspond à aucun enseignement (approfondissement rédigé, pas de `sources/`) porte `"horsProgramme": true` dans `_cours.json` (ex. `integrales`, `"semestre": "Autonomie"`). Il est alors exclu de la grille et des filtres du catalogue et affiché dans une section « Hors programme » à part ; ses cartes et l'en-tête de son sommaire utilisent le fond `.quadrille` (papier millimétré) au lieu de `.seyes`, bordure en pointillés, et l'étiquette `.etiquette-hp` « Hors programme » remplace le semestre (catalogue, sommaire, page chapitre). Les règles de transcription fidèle (`FOND ?`, `AJOUT`…) ne s'y appliquent pas : tout le texte est rédigé.

## Conventions de contenu (transcription des documents de `sources/<cours>/`)

Procédure complète d'ajout : skill **`/nouveau-cours <dossier>`** (`.claude/skills/nouveau-cours/SKILL.md`). Sources possibles : photos de notes, PDF, diapos (PPTX/ODP), Word… mélangés et pas forcément numérotés ; outils : `pdftotext`/`pdftoppm` (poppler) et `soffice --headless --convert-to pdf`. Les photos du cours de probabilités sont à la racine de `sources/` (historique) ; les suivants vont dans un sous-dossier par cours.

Demandes envoyées depuis le site : issues GitHub `[Suggestion] …` (`gh issue list --search "[Suggestion] in:title"`) ; le corps indique la page, la section, le fichier MDX et le passage cité (formules en `$…$`).

Enrichir un cours déjà publié (exemples, explications, schémas, exercices, sans repasser par `sources/`) : skill **`/ameliorer-cours <dossier> [chapitre]`** (`.claude/skills/ameliorer-cours/SKILL.md`). Le texte transcrit reste intact ; chaque ajout est précédé de `{/* AJOUT : <nature> */}` (`grep -rn AJOUT src/content/cours/<cours>`).

- Ordre : numérotation interne (page des notes, n° de diapo, pagination PDF) sinon ordre logique du contenu ; des numéros peuvent manquer. Provenance notée par une référence courte : `4` (page de notes) ou `"cours.pdf p. 3"`, `"slides.pptx #12"` — dans `sources`, `FOND ?`, `TODO`, `<Figure page>`, `<Todo page>`.
- **Transcription fidèle.** Ne rien inventer (ni énoncé, ni question). Erreur de fond repérée → la laisser telle quelle, ajouter `{/* FOND ? … Signalé, non corrigé. */}` juste avant, et la signaler à l'utilisateur. Corriger seulement après son accord.
- **Rédiger en phrases.** Fidèle sur le fond ne veut pas dire recopier la forme d'un diaporama : pas de suites de mots-clés (« Usage : … », « Exemples : a, b, c »), de « Problème / Solution » télégraphiques ni de blagues de présentateur (« Merci Captain Obvious ! ») ; on rédige des phrases complètes, sans rien ajouter ni retirer au contenu. Les listes restent pour les vraies énumérations, et les étiquettes avant une formule sont acceptées.
- Passage illisible/ambigu : `{/* TODO: illisible, <référence> */}` ; énoncé ou figure manquant : `<Todo page={…}>…</Todo>` (visible). Contradiction entre deux sources = point `FOND ?`. Lister les TODO en fin de travail.
- Formules en LaTeX : `$…$` en ligne ; **les formules centrées s'écrivent `$$` seul sur sa ligne** (un `$$x$$` sur une seule ligne est rendu *en ligne* par remark-math). Décimales françaises : `0{,}58`. Pourcentages dans KaTeX : `\%`.
- **Jamais de défilement horizontal sur une formule.** Trois mécanismes : (1) `src/lib/remark-formules.mjs` découpe une formule centrée aux `\qquad` de premier niveau en un groupe `.formules-groupe` qui passe à la ligne (côte à côte sur grand écran, empilé sur mobile) : séparer les formules indépendantes par `\qquad` plutôt que `\quad` ou des espaces ; (2) `src/scripts/formules.ts` ajuste au chargement une formule trop large : réduction sur une ligne si 85 % suffisent, sinon passage à la ligne puis réduction jusqu’à 70 % ; (3) au-delà, **réécrire la formule** : `\begin{aligned} … \\ … \end{aligned}` (calcul en plusieurs étapes, une égalité par ligne, `&=` aligné), plusieurs `$$` successifs, ou valeur numérique sortie de la formule dans le texte. Ne pas compter sur la réduction pour un calcul long : viser ≈ 30 caractères visibles par ligne de formule. Une formule en ligne (`$…$`) longue (fraction `\dfrac` imbriquée, somme développée) se met en formule centrée.
- Contrôle (obligatoire après tout ajout ou modification de formules) : `npm run build`, `npm run preview`, puis dans le navigateur intégré (panneau visible) exécuter `scripts/mesurer-formules.js` et `await mesurerFormules(pages, 360)` sur les chapitres touchés (`mesurerFormules()` sans argument : tout le site ; refaire à 1280 px). Le résultat doit être vide ; chaque entrée donne la formule à réécrire.
- Rendu : les formules centrées sont rendues **en mode en ligne avec `\displaystyle`** dans un `div.katex-display.formule-souple` (remark-formules) pour pouvoir passer à la ligne ; KaTeX n'y coupe qu'après une relation ou un opérateur **de premier niveau** — jamais dans une fraction, une racine, un `\left(…\right)` ou un environnement. Écrire donc une longue somme hors fraction (`\frac{1}{7}(a + b + \dots)`), avec des parenthèses simples plutôt que `\left( \right)` quand elles entourent une longue somme, et couper soi-même les lignes d'un `aligned`.
- **KaTeX : une seule version** (0.19, champ `overrides` de `package.json` pour rehype-katex et micromark-extension-math). La feuille de style importée doit correspondre à la version qui génère le HTML (la 0.19 a renommé `.base` en `.katex-base`, etc.) ; ne pas retirer ces `overrides`.
- Tableaux Markdown : rien à faire pour le mobile. Au build, `rehype-tableaux.mjs` classe chaque tableau ; sous 40rem, un tableau de texte (≥ 3 colonnes, cellules longues) ou une grande grille (≥ 4 colonnes et ≥ 7 lignes) devient une carte par ligne (1re cellule = titre), un tableau large et plat (≥ 7 colonnes, ≤ 3 lignes) est transposé ; les autres restent en grille compacte. Une 1re colonne d'en-tête explicite améliore les cartes.
- Une section = un `##` (apparaît dans le plan et le sommaire) ; sections courtes ; `###` pour les sous-parties.
- Composants : `Definition`, `Theorem` (prop `type` pour changer l'étiquette, ex. « À retenir »), `Property`, `Remark`, `Warning`, `Example`, `Exercise` (+ `<Solution>` repliée, `niveau={1..3}`), `Solution` (aussi pour « Détail du calcul »), `Formulas` + `Formula label`, `Figure` (SVG inline), `Animation`, `Todo`, `HorsAudio` (passage affiché mais non lu dans la version audio). Terminer chaque chapitre par `## Fiche récapitulative` avec `<Formulas>`.
- Révision (composants interactifs, données passées en props depuis un module du dossier du cours, ex. `reseaux/revision/donnees.ts`, types dans `src/lib/revision.ts`) : `Quiz` (`questions`, `nombre` = tirage aléatoire ; QCM à une/plusieurs réponses ou `saisie` ; facultatifs par question : `pourquoi` = justification de chaque proposition dans l'ordre de `choix`, affichée « réponse par réponse » dans l'ordre mélangé de l'affichage, et `retenir` = phrase à retenir), `Flashcards` (`cartes`, `themes`), `Ordonner` (`etapes` dans le bon ordre), `Checklist` (`items`). Suivi dans localStorage `carnet:<id>` ; balisage court dans les textes : `` `code` ``, `**gras**` et, **seulement avec la prop `maths`** (`<Quiz maths …>`, idem `Flashcards`, `Ordonner`, `Checklist`), formules `$…$` en KaTeX (antislashs doublés dans les chaînes TS). Opt-in car d'autres cours écrivent `$FFFE` ou `$HOME` ; un `$` dans `` `code` `` reste littéral. Rendu serveur via `src/lib/revision-katex.ts` ; le navigateur ne charge KaTeX que pour un quiz `maths` qui contient des questions générées. **Questions générées** (valeurs tirées au hasard à chaque affichage, « Recommencer » et « Refaire mes erreurs ») : fonctions `Generateur` dans `src/content/cours/<cours>/revision/generateurs.ts` (export `generateurs`), référencées dans la banque par `tirage('<cours>', '<nom>', generateurs, theme, k)` (premier tirage au build, graine fixe) ; le module du cours doit être déclaré dans `src/scripts/revision/generateurs.ts`. Rendu HTML d'une question partagé serveur/navigateur : `htmlQuestion()` (`src/lib/revision.ts`).
- Figures : redessiner en SVG inline (`currentColor`, `var(--accent)`), `role="img"` + `aria-label` ; ids de `<marker>` uniques par figure.
- **Pas de contenu mixte texte + balise dans le SVG** (ex. `<text>C<tspan>f</tspan></text>`) : si un formateur (IDE) le coupe sur plusieurs lignes, MDX lit le texte comme un paragraphe Markdown et le build casse (« Expected a closing tag for `<text>` »). Utiliser deux `<text>` séparés (indice décalé en x/y).
- Animations : au moins une par cours si pertinent. Types existants : `loi-discrete`, `binomiale-poisson`, `densite` (`loi`: normale|exponentielle|uniforme|toutes), `serie-fourier` (`n` : harmoniques impairs du signal carré, Gibbs), `poles-stabilite` (`p` : pôle d'un système discret du 1er ordre), `encapsulation`, `echange-sequence` (`scenario` : poignee-de-main|tcp-ouverture|tcp-echange|tcp-fenetre|tcp-perte|tcp-3ack|tcp-fermeture|tcp-port-ferme|tcp-rst|tls|dhcp|dhcpv6|ping), `traceroute`, `resolution-dns`, `hub-switch` (`mode` : hub|switch), `codage-ligne` (`bits`), `conversion-binaire` (`valeur`), `masque-ip` (`ip`, `prefixe`), `permissions` (`octal` : ex. `4755`, `type` : fichier|repertoire ; droits rwx/SUID/SGID/sticky cliquables ↔ notation `ls` et octale), `execution-instruction` (programme Z80 pas à pas : recherche/opcode fetch, décodage, exécution ; PC, RI, A, B, bus et mémoire), `entrainement-cidr` (`min`, `max` : préfixe tiré ; saisie masque/réseau/diffusion/hôtes, correction en binaire), `nature-adresse` (`version` : 4|6 ; catégorie d'une adresse tirée au hasard), `interruption-z80` (`port1` : octet initial du port d'entrée ; simulateur du programme d'interruption Z80 en mode 1 : pas à pas, bouton « Demander INT », pile, ports 01h/02h), `riemann` (`f` : x2|sin|exp|inv|racine|cubique, `n`, `methode` : gauche|droite|milieu|trapezes ; somme comparée à la valeur exacte), `aire-cumulee` (`f` : cos|parabole|lineaire, `x` ; aire signée de a à x et courbe de la primitive F avec sa tangente de pente f(x)). Animations pas à pas : lecteur commun `sequenceur.ts` (boutons |◀ ◀ ▶ ▶|, état final affiché au départ, respecte `prefers-reduced-motion`). Nouvelle animation = nouveau module dans `src/scripts/animations/` + entrée dans le registre.

## Version audio (lecteur « Écouter ce chapitre »)

- `npm run audio` = `astro build` puis `scripts/generer-audio.mjs` : lit le texte des pages construites (`.prose-cours`, sans figures/animations/boutons/composants interactifs ni exercices — `<Exercise>` et tout bloc contenant une correction repliée ; blocs de code remplacés par « Exemple de commandes à lire à l'écran. » ; **tableaux de valeurs** (au moins 4 cellules de données, dont les trois quarts sont des nombres, intervalles ou opérations : tables de lois, séries statistiques, tableaux de conversion) remplacés par « Tableau de valeurs à lire à l'écran. », les tableaux explicatifs restant lus ; blocs repliés « Détail du calcul » / « Démonstration » non lus ; en-têtes de blocs lus, « Définition : … » ; formules KaTeX rendues prononçables par `formule()` : grec, fractions, racines, sommes, intégrales…) et le synthétise avec edge-tts (`msedge-tts`, voix `fr-FR-HenriNeural`) dans `public/audio/<cours>/<slug>.mp3`. Sans argument : les cours qui ont déjà un dossier `public/audio/<cours>/` (tous les cours publiés en ont un). Un nouveau cours : `npm run audio -- <cours>`.
- **Ordre : l'audio se génère en dernier**, une fois que l'utilisateur a tranché les points `FOND ?` de la session (le lui demander d'abord ; sinon les pistes sont à refaire).
- **Revue du texte lu avant chaque génération (obligatoire)** : `npm run build` puis `node scripts/generer-audio.mjs --apercu <cours>`, et relire passage par passage les chapitres concernés en se demandant si chacun apporte quelque chose **à l'oreille**. Exclure ce qui ne sert à rien en écoute :
  - dictées de nombres ou de valeurs (tableaux de données, listes de mesures, coordonnées) et calculs numériques longs (suites d'opérations, applications numériques détaillées) ;
  - renvois à ce qui n'est pas lu (« voir la figure ci-dessous », « dans le tableau suivant », « cliquer sur… ») et explications de figures, d'animations ou de code ;
  - répétitions (même formule redite juste après, rappel identique à un paragraphe précédent), métadonnées et consignes (barème, mode d'emploi d'un contrôle, provenance) ;
  - chapitre entier sans intérêt à l'écoute (outils interactifs, tables, sujets d'examen) : `audio: false` dans son frontmatter.
  On garde ce qui s'écoute : définitions, propriétés, raisonnements, intuitions, pièges, formules courtes, résultats d'exemples, fiche récapitulative.
- Moyens d'exclure, du plus général au plus local : règles automatiques du script (tableaux de nombres, blocs repliés « Détail du calcul » / « Démonstration », exercices, figures, code) ; mettre un calcul dans `<Solution titre="Détail du calcul">` (replié à l'écran aussi) ; envelopper un passage dans `<HorsAudio>…</HorsAudio>` (affiché, non lu ; bloc entier, pas un morceau de phrase) ; `audio: false` pour tout le chapitre. Signaler à l'utilisateur, dans le compte rendu, ce qui a été exclu et pourquoi.
- **Toute modification d'un chapitre qui a une piste impose `npm run audio`** puis de committer `public/audio/` et `src/lib/pistes-audio.json` (sinon l'audio ne correspond plus au texte). Seuls les chapitres dont le texte lu a changé sont régénérés (empreinte `<slug>.sha1`) ; les pistes de chapitres supprimés/renommés sont effacées.
- `src/lib/pistes-audio.json` (généré, ne pas éditer) dit à `[chapitre].astro` quels chapitres ont un lecteur. Le lecteur enchaîne les pistes suivantes dans la même page (lecture continue écran verrouillé, Media Session pour les boutons précédent/suivant).
- Chapitres exclus (purement interactifs) : `audio: false` dans le frontmatter du chapitre, plus tout chapitre de moins de 1500 caractères lus. `--apercu` affiche le texte lu, `--chapitre <slug> --force` force une piste.
- Les MP3 ne sont **pas** précachés par le service worker (`generer-sw.mjs` ignore `audio/`). Le service edge-tts doit être joignable (`speech.platform.bing.com`).

## PWA (installable + hors ligne)

- `npm run build` = `astro build` → `pagefind` → `scripts/generer-sw.mjs`, qui écrit `dist/sw.js` : **tout** le site est précaché (pages, `/_astro/*` en woff2 seulement, index Pagefind). Aucun fichier à tenir à jour : un nouveau cours est précaché automatiquement.
- Stratégie : pages réseau d'abord (3,5 s de délai si une copie existe) puis cache ; assets et recherche cache d'abord. Chaque déploiement change le nom du cache (`carnet-<hash>`), l'ancien est supprimé à l'activation.
- Le worker n'est enregistré qu'en production (`import.meta.env.PROD`) : `npm run dev` ne l'installe pas. HTTPS obligatoire hors `localhost` (fourni par Netlify).
- Pièges rencontrés : (1) **ne jamais précacher `/404.html`** (nginx la déclare `internal` → 404 en accès direct → `cache.addAll` échoue et le worker ne s'installe pas) ; (2) le cache doit être lu avec `ignoreVary: true` (une requête de module envoie un en-tête `Origin` absent de la requête de précache, sinon l'import de Pagefind échoue hors ligne) ; (3) nginx:alpine ne connaît pas `.webmanifest` (type forcé dans `nginx.conf`) et `/sw.js` doit rester en `Cache-Control: no-cache`.
- Test hors ligne : construire l'image Docker, lancer le conteneur, ouvrir le site, attendre l'installation (≈ 3 s), couper le conteneur, recharger. Dans le navigateur intégré de Claude Code, les requêtes d'un service worker ne passent que pour un serveur déclaré dans `.claude/launch.json` (`{"name":"nginx","url":"http://localhost:8089","port":8089}`) ; sinon l'enregistrement échoue sans message clair.
- Changer le logo : régénérer les 5 PNG de `public/` (carré arrondi `#3b4bc8`, « c » italique Fraunces 700 blanc, marge rouge à 20 %) ; les versions *maskable* gardent la lettre dans la zone centrale (≈ 60 %).

## Design (« Carnet »)

Papier chaud + encre bleue, réglure Seyès (`.seyes`) en accent visuel. Titres Fraunces, texte IBM Plex Sans (polices auto-hébergées via @fontsource). Toutes les couleurs passent par les variables CSS de `global.css` (`--paper`, `--ink`, `--accent`… redéfinies sous `[data-theme='dark']`) ; la teinte `--h` vient du cours. Thème : `data-theme` posé avant rendu (script inline dans `Base.astro`), bascule auto → clair → sombre stockée sous `carnet:theme`.

Pièges connus : **Pagefind est épinglé à 1.5.2 exactement** — à partir de 1.6.0 le binaire exige AVX2 et plante (`Illegal instruction`, exit 132, sans message) sur le serveur Dokploy (Xeon E3-1220 V2, sans AVX2). Avant toute montée de version, tester `npx pagefind --version` dans `node:lts-alpine` sur le serveur. Tailwind v4 utilise la propriété CSS `translate` (pas `transform`) ; la CSP (`netlify.toml`, et `nginx.conf` pour Docker) impose `'wasm-unsafe-eval'` pour Pagefind ; KaTeX est exclu de l'index Pagefind (`pagefind.yml`).

## Déploiement

**Netlify, uniquement sur tag Git** : un push sur `main` ne déploie rien. `netlify.toml` contient `ignore = "exit 0"` (tous les builds déclenchés par Netlify sont annulés) et les en-têtes repris de `nginx.conf` (CSP, `sw.js` en `no-cache`, cache immuable `/_astro/*`, type du `.webmanifest`) — toute modification d'en-tête est à faire dans les deux fichiers. Le workflow `.github/workflows/deploiement-netlify.yml` (push d'un tag ou lancement manuel) fait `npm ci`, `npm run check`, `npm test`, puis `netlify deploy --prod --no-build --dir=dist` (netlify-cli épinglé) avec les secrets GitHub `NETLIFY_AUTH_TOKEN` et `NETLIFY_SITE_ID`. Publier : `git tag vAAAA.MM.JJ && git push origin vAAAA.MM.JJ`.

Le `Dockerfile` + `nginx.conf` (ancien déploiement Dokploy) restent pour un test local. `sources/` est exclu par `.gitignore` et `.dockerignore` : ne jamais le publier.
