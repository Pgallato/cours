# Carnet — site de révision ING1

Site statique de révision pour les cours de première année d'école d'ingénieur :
un chapitre par page, formules en LaTeX (KaTeX), recherche plein texte (Pagefind),
suivi de progression local (sans compte), thème clair/sombre, impression propre.

**Stack :** Astro + MDX · Tailwind CSS v4 · KaTeX · Pagefind · nginx (Docker).

---

## Lancer en local

Prérequis : Node.js ≥ 22 (LTS).

```bash
npm install          # une seule fois
npm run dev          # http://localhost:4321 — rechargement à chaud
```

La recherche (Ctrl/⌘ + K) utilise l'index généré au build. Pour la tester :

```bash
npm run build        # astro build + indexation Pagefind → dist/
npm run preview      # sert dist/ sur http://localhost:4321
```

Autres commandes :

| Commande          | Rôle                                              |
| ----------------- | ------------------------------------------------- |
| `npm run check`   | Vérifie les types et le schéma du contenu         |
| `docker build -t carnet .` puis `docker run -p 8080:80 carnet` | Teste l'image de production sur http://localhost:8080 |

---

## Ajouter un cours (pas à pas)

> Avec Claude Code : déposer les documents du cours (photos, PDF, PPTX, Word…, numérotés ou non)
> dans `sources/<cours>/`, puis lancer
> `/nouveau-cours <cours>` — le skill transcrit, vérifie et rend compte (points de fond, TODO).

**Règle d'or : un cours = un dossier. Aucun autre fichier à modifier.**
Catalogue, filtres, navigation, pages et recherche se mettent à jour tout seuls.

1. **Copier le gabarit** :

   ```bash
   cp -r src/content/_template src/content/cours/mecanique
   ```

   Le nom du dossier (`mecanique`) devient l'URL : `/cours/mecanique/`.

2. **Renseigner `_cours.json`** :

   ```json
   {
     "titre": "Mécanique du point",
     "matiere": "Physique",
     "semestre": "S2",
     "description": "Cinématique, dynamique et énergie du point matériel.",
     "brouillon": false
   }
   ```

   Facultatif : `"annee"`, `"teinte"` (0–360, couleur d'accent ;
   sinon déduite de la matière). `"brouillon": true` cache le cours du catalogue.

3. **Écrire un fichier par chapitre**, nommé `NN-titre-du-chapitre.mdx` :

   ```mdx
   ---
   titre: Cinématique du point
   resume: Position, vitesse et accélération dans différents repères.
   tags: [vitesse, accélération]
   sources: [1, 2, 3]
   ---

   ## Vecteur vitesse

   <Definition titre="Vitesse">
   $$\vec v = \frac{d\vec{OM}}{dt}$$
   </Definition>

   <Exercise titre="Exercice 1" niveau={1}>
   Un point se déplace selon $x(t) = 3t^2$. Calculer sa vitesse.

   <Solution>
   $v(t) = 6t$.
   </Solution>
   </Exercise>
   ```

   - le préfixe `01-`, `02-`… donne l'ordre ; l'URL est le reste du nom (`/cours/mecanique/cinematique-du-point/`) ;
   - chaque `##` devient une section du plan latéral et du sommaire ;
   - formules : `$…$` en ligne, `$$…$$` centrées.

4. **Vérifier** : `npm run dev`, puis `npm run build` (le build échoue si le frontmatter est invalide).

5. **Publier** : `git add . && git commit -m "Cours : mécanique" && git push` (pas de mise en ligne), puis, quand on veut publier, un tag : `git tag v2026.11.25 && git push origin v2026.11.25` → GitHub Actions construit et déploie sur Netlify.

### Composants disponibles (sans import)

| Composant | Usage |
| --- | --- |
| `<Definition titre="…">` | Définition |
| `<Theorem titre="…">` | Théorème (`type="À retenir"` pour changer l'étiquette) |
| `<Property titre="…">` | Propriété |
| `<Remark>` | Remarque |
| `<Warning titre="…">` | Piège / erreur classique |
| `<Example titre="…">` | Exemple avec calcul détaillé |
| `<Exercise titre="…" niveau={1-3}>` | Exercice ; correction dans `<Solution>` (repliée) |
| `<Solution titre="…">` | Bloc dépliable (correction, détail d'un calcul) |
| `<Formulas>` + `<Formula label="…">` | Fiche récapitulative des formules |
| `<Figure legende="…" page={N}>` | Figure SVG inline |
| `<Animation type="…" params={{…}}>` | Visualisation interactive : `loi-discrete`, `binomiale-poisson`, `densite` |
| `<Todo page={N}>` | Passage à compléter (visible à l'écran, masqué à l'impression) |

Un exemple de chaque composant se trouve dans `src/content/_template/01-titre-du-chapitre.mdx`.

### Ajouter une animation

Créer `src/scripts/animations/mon-anim.ts` (export par défaut `(scene, params) => void`),
puis l'ajouter au registre de `src/scripts/animations/index.ts`. Elle n'est chargée que sur
les pages qui l'utilisent.

---

## Déployer sur Netlify (à chaque tag)

Un `git push` sur `main` **ne met rien en ligne** : seuls les tags déclenchent un déploiement.

- `netlify.toml` : `ignore = "exit 0"` annule tous les builds lancés par Netlify lui-même
  (push, deploy previews) ; il porte aussi les en-têtes de sécurité et de cache (repris de `nginx.conf`).
- `.github/workflows/deploiement-netlify.yml` : à chaque tag poussé, `npm ci`, `npm run check`,
  `npm test` (build + liens), puis `netlify deploy --prod --no-build --dir=dist`.
  Si une vérification échoue, rien n'est mis en ligne.

Mise en place (une fois) : dans GitHub, **Settings → Secrets and variables → Actions**, créer
`NETLIFY_AUTH_TOKEN` (Netlify : *User settings → Applications → Personal access tokens*) et
`NETLIFY_SITE_ID` (Netlify : *Project configuration → General → Project ID*).

Publier :

```bash
git tag v2026.11.25
git push origin v2026.11.25
```

Le workflow peut aussi être relancé à la main (onglet **Actions** → *Run workflow*, en choisissant le tag).

L'ancien déploiement Docker (`Dockerfile` + `nginx.conf`) reste utilisable pour tester l'image en local.

---

## Installer comme une application (PWA)

Le site est installable et **fonctionne hors ligne** (tous les cours sont mis en cache à la première visite).
L'installation exige **HTTPS** (fourni par Netlify).

- **Android (Chrome)** : bouton « Installer l'application » en bas de page, ou menu ⋮ → *Installer l'application*.
- **iPhone / iPad (Safari)** : Partager → *Sur l'écran d'accueil*.
- **Ordinateur (Chrome, Edge)** : icône d'installation dans la barre d'adresse.

Après chaque déploiement, l'application se met à jour toute seule à la visite suivante (une fois en ligne).

## Version audio des chapitres

Les chapitres qui ont une piste (`public/audio/<cours>/<chapitre>.mp3`) affichent un lecteur
« Écouter ce chapitre » qui enchaîne automatiquement les chapitres suivants (même écran verrouillé).
La voix est celle de Microsoft Edge (edge-tts) et lit **le texte publié** de la page.

**Après toute modification d'un chapitre qui a une piste**, régénérer l'audio puis committer le résultat :

```bash
npm run audio                     # refait seulement les chapitres dont le texte a changé
npm run audio -- probabilites     # ajouter la version audio d'un autre cours
npm run audio -- --apercu         # voir le texte qui sera lu, sans rien générer
git add public/audio src/lib/pistes-audio.json
```

Il faut un accès Internet (service `speech.platform.bing.com`). Les MP3 ne sont pas mis en cache
hors ligne par l'application.

## Suivi personnel

« Vu », favoris et « reprendre là où je me suis arrêté » sont enregistrés dans le
`localStorage` du navigateur : rien n'est envoyé à un serveur, et la progression est
propre à chaque appareil/navigateur.
