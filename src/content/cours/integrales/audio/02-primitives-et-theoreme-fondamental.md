---
source: b4e2377196dccf02463471ab787839b6dcda2da5
---

## Le raccourci

Au chapitre 1, calculer l'intégrale de zéro à un de x au carré a demandé une formule de somme et un passage à la limite. Ce chapitre montre qu'il suffit en fait de trouver une fonction F dont la dérivée est f, puis de calculer F de un moins F de zéro. Pour x au carré, la fonction F de x égale x au cube sur trois convient. F de un moins F de zéro vaut un tiers : le résultat tombe en une ligne.

Ce lien entre l'aire, c'est-à-dire l'intégrale, et la pente, c'est-à-dire la dérivée, deux notions qui semblent sans rapport, est le résultat central de l'analyse. On l'appelle le théorème fondamental.

## Primitives

Définition : une primitive. Soit f une fonction définie sur un intervalle I. Une primitive de f sur I est une fonction F, dérivable sur I, telle que F prime de x égale f de x pour tout x de I.

Un exemple : retrouver une primitive en dérivant à l'envers. Pour f de x égale deux x, la fonction x au carré convient, mais aussi x au carré plus sept, ou x au carré moins pi. Pour le cosinus, une primitive est le sinus. Pour e puissance x, c'est e puissance x elle-même. Et pour x au carré, on pense à x au cube, dont la dérivée est trois x au carré : il faut donc diviser par trois, et une primitive est x au cube sur trois.

Théorème : toutes les primitives à partir d'une seule. Si F est une primitive de f sur un intervalle I, alors les primitives de f sur I sont exactement les fonctions F de x plus C, où C est une constante réelle.

Pourquoi ? Si G est une autre primitive, la dérivée de G moins F vaut f moins f, c'est-à-dire zéro, sur I. Or une fonction de dérivée nulle sur un intervalle est constante, c'est une conséquence du théorème des accroissements finis. Donc G égale F plus une constante.

Attention : le mot « intervalle » compte. Sur l'ensemble des réels non nuls, qui n'est pas un intervalle, prenons la fonction égale à logarithme de la valeur absolue de x pour x négatif, et à logarithme de la valeur absolue de x plus cinq pour x positif. Sa dérivée vaut un sur x partout, et pourtant elle n'est pas de la forme logarithme de valeur absolue de x plus une constante. On travaille donc toujours sur un intervalle où la fonction est définie.

Un exemple : imposer une condition. On cherche la primitive de f de x égale trois x au carré moins quatre x plus un, qui vaut deux en x égale un. Les primitives sont F de x égale x au cube moins deux x au carré plus x, plus C. La condition F de un égale deux donne un moins deux plus un plus C, c'est-à-dire C, égal à deux. La primitive cherchée est donc x au cube moins deux x au carré plus x plus deux.

## L’aire cumulée

Fixons a, et regardons l'aire sous f entre a et un point x qui bouge. On définit ainsi F de x égale l'intégrale de a à x de f de t d t. C'est une fonction de x. La variable d'intégration s'appelle t, pour ne pas la confondre avec la borne x.

Quand x avance d'un petit pas h, l'aire augmente d'une fine bande, de largeur h et de hauteur presque égale à f de x. Autrement dit, F de x plus h, moins F de x, qui est l'intégrale de x à x plus h de f, vaut à peu près f de x fois h. En divisant par h, le taux d'accroissement de F est à peu près f de x.

Ce taux d'accroissement tend vers f de x : la dérivée de l'aire cumulée est la hauteur de la courbe.

L'animation de cette partie permet de faire glisser x et d'observer la pente de F, représentée par sa tangente. On constate que cette pente est positive quand f est positive, nulle quand f s'annule, et négative quand f est négative.

## Le théorème fondamental

Théorème fondamental de l'analyse. Soit f une fonction continue sur un intervalle I, et a un point de I. La fonction F de x égale l'intégrale de a à x de f de t d t est la primitive de f sur I qui s'annule en a. En particulier, toute fonction continue sur un intervalle admet des primitives.

À retenir : le calcul d'une intégrale. Si f est continue sur l'intervalle de a à b, et si F est n'importe quelle primitive de f, alors l'intégrale de a à b de f de x d x vaut F de b moins F de a. On le note avec un crochet : crochet de F de x, entre a et b.

Pourquoi la primitive choisie n'a pas d'importance ? Deux primitives diffèrent d'une constante. Dans la différence F de b plus C, moins F de a plus C, la constante disparaît. On prend donc la primitive la plus simple, celle où C vaut zéro.

Un exemple : trois calculs immédiats. Premier calcul : l'intégrale de zéro à un de x au carré. Une primitive est x au cube sur trois ; entre zéro et un, cela donne un tiers moins zéro, soit un tiers. Deuxième calcul : l'intégrale de zéro à pi du sinus. Une primitive est moins cosinus ; on obtient moins cosinus de pi, moins, moins cosinus de zéro, soit un plus un, c'est-à-dire deux. Troisième calcul : l'intégrale de un à e de un sur x. Une primitive est le logarithme ; on obtient un moins zéro, soit un. Le deuxième calcul confirme l'aire de l'arche de sinus annoncée au chapitre 1.

Attention aux parenthèses du crochet. Le crochet de F entre a et b vaut F de b moins F de a. Quand F de a est négatif, ou est une somme, on l'écrit entre parenthèses. Par exemple, le crochet de x au carré moins trois x, entre moins un et deux, vaut : quatre moins six, moins, entre parenthèses, un plus trois. Cela fait moins deux moins quatre, soit moins six. Et non pas moins deux moins un plus trois.

## Dériver une intégrale

Le théorème fondamental se combine avec la dérivation des fonctions composées.

Propriété : une borne supérieure variable. Si f est continue et u dérivable, et si G de x est l'intégrale de a à u de x de f de t d t, alors G prime de x égale u prime de x fois f de u de x. Plus généralement, la dérivée de l'intégrale de v de x à u de x de f de t d t vaut u prime de x fois f de u de x, moins v prime de x fois f de v de x.

Démonstration : avec F une primitive de f, G de x égale F de u de x, moins F de a. Donc G prime de x égale u prime de x fois F prime de u de x, c'est-à-dire u prime de x fois f de u de x. Pour deux bornes variables, F de u de x moins F de v de x se dérive de la même façon.

Un exemple : une fonction sans primitive explicite. La fonction e puissance moins t au carré n'a pas de primitive exprimable avec les fonctions usuelles. Pourtant, G de x égale l'intégrale de zéro à x de e puissance moins t au carré existe, et sa dérivée est e puissance moins x au carré. Avec une borne en x au carré : si H de x est l'intégrale de zéro à x au carré de e puissance moins t au carré, alors H prime de x égale deux x fois e puissance moins x puissance quatre. C'est exactement ainsi qu'est définie la fonction de répartition de la loi normale, qu'on lit dans une table.

Attention : on dérive par rapport à la borne, pas par rapport à la variable muette. Dans l'intégrale de zéro à x du cosinus de t, on dérive par rapport à x, la borne. Le résultat est cosinus de x, et non pas moins sinus de t, ni cosinus de t.

## Exercices

Premier exercice, de niveau facile : des primitives à vue. Donner une primitive de quatre fonctions. f un de x égale quatre x au cube moins six x plus deux. f deux de x égale un sur x au carré, sur les réels strictement positifs. f trois de x égale racine de x. Et f quatre de x égale trois e puissance x moins sinus de x. Mettez sur pause pour chercher.

La méthode : dériver à l'envers, terme par terme, en écrivant les fonctions comme des puissances de x quand c'est possible. Pour f un, on trouve x puissance quatre moins trois x au carré plus deux x. Pour f deux, un sur x au carré, c'est x puissance moins deux : une primitive est x puissance moins un divisé par moins un, c'est-à-dire moins un sur x. Pour f trois, racine de x, c'est x puissance un demi : une primitive est x puissance trois demis divisé par trois demis, soit deux tiers de x racine de x. Pour f quatre, on trouve trois e puissance x plus cosinus de x. Vérification : on dérive chaque primitive et on retrouve la fonction de départ.

Deuxième exercice, de niveau facile : des calculs d'intégrales. Calculer l'intégrale de moins un à deux de x au carré moins deux x, l'intégrale de zéro à pi sur deux du cosinus, et l'intégrale de un à quatre de un sur racine de x. Mettez sur pause pour chercher.

La méthode : trouver une primitive, puis faire la différence entre les deux bornes, avec des parenthèses. Pour la première, une primitive est x au cube sur trois moins x au carré. En deux, elle vaut moins quatre tiers ; en moins un, elle vaut aussi moins quatre tiers. La différence est nulle : l'intégrale vaut zéro. Les aires au-dessus et au-dessous de l'axe se compensent exactement. Pour la deuxième, une primitive est le sinus, et l'intégrale vaut un. Pour la troisième, une primitive est deux racine de x, et l'intégrale vaut quatre moins deux, soit deux.

Troisième exercice, de niveau moyen : dériver sans intégrer. Calculer la dérivée de G de x égale l'intégrale de x à deux x de un sur t, pour x positif. Que peut-on en conclure ? Retrouver le résultat par un calcul direct. Mettez sur pause pour chercher.

La méthode : appliquer la formule à deux bornes variables. G prime de x vaut deux fois un sur deux x, moins un fois un sur x : c'est zéro. G est donc constante sur les réels strictement positifs. Par le calcul direct, G de x égale logarithme de deux x moins logarithme de x, c'est-à-dire logarithme de deux. Pour tout x positif, l'aire sous un sur t entre x et deux x vaut logarithme de deux : quand on va plus loin, la courbe est plus basse, mais l'intervalle est plus large, exactement dans les mêmes proportions.

Quatrième exercice, de niveau difficile : l'étude d'une fonction définie par une intégrale. Soit F de x égale l'intégrale de zéro à x de un sur un plus t puissance quatre, pour x réel. Première question : justifier que F est dérivable et donner ses variations. Deuxième question : montrer que F est impaire. Troisième question : montrer que, pour x supérieur ou égal à un, F de x est inférieure ou égale à un plus l'intégrale de un à x de un sur t puissance quatre, et en déduire que F est bornée. Mettez sur pause pour chercher.

La méthode. Pour la première question, on utilise le théorème fondamental : la fonction intégrée est continue sur tous les réels, donc F est dérivable, et F prime de x égale un sur un plus x puissance quatre, qui est strictement positif. F est strictement croissante, et F de zéro vaut zéro.

Pour la deuxième question, on pose G de x égale F de moins x. Sa dérivée vaut moins F prime de moins x, c'est-à-dire moins F prime de x. Donc G plus F a une dérivée nulle : c'est une constante, qui vaut sa valeur en zéro, soit zéro. Ainsi F de moins x égale moins F de x.

Pour la troisième question, on coupe l'intégrale en un. Le morceau de zéro à un est inférieur à l'intégrale de la constante un, donc à un. Sur le morceau de un à x, on majore un sur un plus t puissance quatre par un sur t puissance quatre. On calcule cette intégrale avec la primitive moins un sur trois t au cube, et on trouve que F de x est au plus quatre tiers. Avec l'imparité, la valeur absolue de F est inférieure ou égale à quatre tiers sur tous les réels.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

Une primitive : F prime égale f sur un intervalle I ; et toutes les primitives s'écrivent F plus C.

Le théorème fondamental : pour f continue, la dérivée par rapport à x de l'intégrale de a à x de f de t d t, c'est f de x.

Le calcul d'une intégrale : l'intégrale de a à b de f de x d x égale le crochet de F entre a et b, c'est-à-dire F de b moins F de a.

Et les bornes variables : la dérivée de l'intégrale de v de x à u de x de f vaut u prime de x fois f de u de x, moins v prime de x fois f de v de x.
