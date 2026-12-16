---
source: 1ca2bb914e3aaa09a5a336d976edb8f53f125e7c
---

## Moyenne d'une série numérique

Les paramètres de ce chapitre sont des critères de position : ils indiquent autour de quelle valeur se situe la série.

### Moyenne simple

Définition : la moyenne arithmétique. On note x i les valeurs de la série, et grand N leur nombre. La moyenne, notée x barre, est la somme des x i divisée par grand N.

Un exemple : les notes d'un devoir. Un professeur corrige dix copies. Les notes s'étalent de 2 à 18. On additionne les dix notes, on divise par dix, et on trouve une moyenne de 11,9.

### Moyenne pondérée

Définition : quand chaque valeur x i est affectée d'un coefficient, ou d'un effectif, noté n i, la moyenne pondérée est la somme des n i fois x i, divisée par grand N. Ici, grand N est la somme des coefficients n i.

Un exemple : les résultats d'un étudiant à un examen. Le tableau donne cinq notes, de 6 à 17, chacune avec son coefficient, entre un et trois ; la note 14 est celle qui pèse le plus, avec le coefficient trois. On multiplie chaque note par son coefficient et on additionne : on obtient 111. La somme des coefficients vaut 9. La moyenne pondérée vaut donc 111 sur 9, soit environ 12,33.

## Moyenne d'une série classée

Définition : quand les valeurs sont regroupées en classes, on remplace chaque classe par son centre, noté c i, et on calcule la moyenne pondérée par les effectifs. La moyenne est donc la somme des n i fois c i, divisée par grand N.

Un exemple : les tirages des quotidiens de province. Le tableau répartit cent quotidiens en sept classes de tirage, de 5 000 à 200 000 exemplaires. Les classes sont de largeurs différentes. Les plus fournies sont les petits tirages, avec 24 journaux entre 10 000 et 30 000 exemplaires ; les gros tirages, au-delà de 150 000, ne concernent que 6 journaux. On prend le centre de chaque classe, de 7 500 pour la première à 175 000 pour la dernière, on le multiplie par l'effectif de la classe, on additionne, et on divise par cent. On trouve une moyenne de 55 700 exemplaires.

Attention : c'est une valeur approchée. Remplacer chaque classe par son centre revient à supposer que les valeurs y sont réparties régulièrement. La moyenne d'une série classée est donc une approximation de la vraie moyenne des données brutes.

## Mode ou classe modale

Définition : le mode, ou la classe modale, est la valeur du caractère, ou la classe, qui correspond à l'effectif rectifié le plus élevé. C'est un critère de position.

### À partir d'un histogramme

Sur un histogramme, l'effectif le plus élevé correspond au rectangle le plus haut. La figure montre un histogramme de quatre classes, de 100 à 500 ; le rectangle le plus haut est celui de la classe de 200 à 300. C'est la classe modale, et la valeur modale, le mode, est son centre : 200 plus 300, divisé par deux, soit 250.

### Série à amplitudes égales

Lorsque les amplitudes des classes sont égales, il suffit de chercher le plus grand nombre dans la colonne des effectifs.

Un exemple : des salaires, en classes de même largeur, 200 euros. Le tableau répartit les employés en quatre classes, de 3 600 à 4 400 euros. La classe la plus fournie, avec 130 employés, est celle de 4 000 à 4 200 euros : c'est la classe modale. Le salaire modal est son centre, 4 100 euros.

### Série à amplitudes inégales

Lorsque les amplitudes sont inégales, il faut calculer les effectifs rectifiés. On ramène chaque effectif à une amplitude de référence, ici 100 euros : on le multiplie par l'amplitude de référence, divisée par l'amplitude de la classe.

Un exemple : des salaires, en classes de largeurs inégales. La première classe, de 1 200 à 1 300 euros, a la largeur de référence, 100 euros, et compte 40 employés : son effectif rectifié reste 40. La deuxième, de 1 300 à 1 500, est deux fois plus large et compte 100 employés : son effectif rectifié vaut 100 divisé par deux, soit 50. La troisième, de 1 500 à 2 000, est cinq fois plus large et compte 130 employés : effectif rectifié, 26. La dernière, de 2 000 à 3 000, est dix fois plus large et compte 20 employés : effectif rectifié, 2. Le plus grand effectif rectifié est 50 : la classe modale est celle de 1 300 à 1 500 euros, et le salaire modal vaut 1 400 euros.

Attention : ne pas lire l'effectif brut. Dans cet exemple, la classe qui a l'effectif brut le plus grand, c'est celle de 1 500 à 2 000 euros, avec 130 employés. Mais elle est cinq fois plus large que la classe de référence. Ramenés à une même largeur, ses employés sont moins serrés que ceux de la classe de 1 300 à 1 500 : ce n'est pas elle, la classe modale. D'ailleurs, sur un histogramme à amplitudes inégales, c'est l'effectif rectifié qui donne la hauteur du rectangle.

## Médiane

Définition : la médiane d'une série statistique est le nombre qui partage cette série en deux parties de même effectif, les valeurs du caractère étant rangées dans l'ordre croissant. C'est un critère de position.

### Par le calcul

Un exemple : la répartition des élèves d'une classe d'après leur résultat au saut en longueur. Le tableau compte 32 élèves, répartis en cinq classes de 40 centimètres, de 160 à 360 centimètres. La classe la plus fournie est celle de 240 à 280 centimètres, avec 11 élèves.

L'effectif total vaut 32, donc le mi-effectif vaut 16. On dresse le tableau des effectifs cumulés croissants, qu'on abrège en E C C : on additionne les effectifs au fur et à mesure. On obtient 1, puis 6, puis 17, puis 24, puis 32. Le mi-effectif, 16, se place entre 6 et 17 : la médiane, notée M e, tombe dans la classe de 240 à 280 centimètres. Par proportionnalité, M e vaut 240 plus 40 fois 10 sur 11, soit environ 276,36 centimètres.

Remarque : d'où vient cette formule ? Sur la classe de 240 à 280, l'effectif cumulé passe de 6 à 17. Il manque 16 moins 6, soit 10 élèves, pour atteindre le mi-effectif, sur les 11 élèves de la classe. En supposant ces 11 élèves répartis régulièrement sur les 40 centimètres de la classe, on avance de dix onzièmes de la largeur. La médiane vaut donc le début de la classe, 240, plus l'amplitude, 40, multipliée par 16 moins 6, sur 11. C'est une interpolation linéaire : on remplace la courbe des effectifs cumulés par un segment de droite sur la classe.

### Graphiquement

On peut aussi utiliser la courbe des effectifs cumulés croissants : on lit l'abscisse du point d'ordonnée 16, le mi-effectif. La figure montre cette courbe, qui monte de 1 élève à 200 centimètres jusqu'à 32 élèves à 360 centimètres. La droite horizontale à la hauteur 16 coupe la courbe en un point dont l'abscisse, la médiane, se situe un peu avant 280 centimètres.

### Signification de la médiane

Il y a autant d'élèves qui sautent plus de 276,36 centimètres que d'élèves qui sautent moins de 276,36 centimètres.

## Fiche récapitulative

Pour terminer, la fiche récapitulative des paramètres de position.

La moyenne simple : x barre égale la somme des x i, divisée par grand N.

La moyenne pondérée : x barre égale la somme des n i x i, divisée par grand N.

Pour une série classée, de centres c i : x barre égale la somme des n i c i, divisée par grand N.

L'effectif rectifié : l'effectif n i, multiplié par l'amplitude de référence, divisée par l'amplitude de la classe.

Le mode : le centre de la classe d'effectif rectifié le plus élevé.

Et la médiane, quand elle tombe dans la classe de a à b : M e égale a, plus b moins a, multiplié par une fraction. Au numérateur, le mi-effectif moins l'effectif cumulé avant la classe ; au dénominateur, l'effectif de la classe.
