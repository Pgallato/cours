---
source: ac17dbb410a4ecc495711826386d5f01920a6d30
---

## L’idée

La dérivée d'un produit u v est u prime v plus u v prime. En intégrant cette égalité, on obtient une formule qui échange l'intégrale de u v prime contre celle de u prime v. C'est utile quand u prime v est plus simple que u v prime. C'est typiquement le cas quand u est un polynôme, car sa dérivée baisse de degré, ou un logarithme, car sa dérivée, un sur x, est une fraction simple.

## La formule

Théorème : l'intégration par parties, qu'on abrège en I P P. Soient u et v deux fonctions de classe C un sur l'intervalle de a à b, c'est-à-dire dérivables à dérivée continue. Alors l'intégrale de a à b de u fois v prime est égale au crochet de u v entre a et b, moins l'intégrale de a à b de u prime fois v. En primitives : l'intégrale de u v prime égale u v moins l'intégrale de u prime v.

Démonstration : u v est une primitive de sa dérivée, u prime v plus u v prime. Donc le crochet de u v entre a et b est égal à l'intégrale de u prime v plus l'intégrale de u v prime. Il suffit d'isoler l'intégrale de u v prime.

Méthode : la mise en œuvre, en quatre étapes. Un : écrire la fonction à intégrer comme un produit u fois v prime. Deux : poser clairement les quatre fonctions, u, u prime, v prime et v, où v est une primitive de v prime, sans constante. Trois : appliquer la formule, crochet compris. Quatre : calculer l'intégrale restante, qui doit être plus simple que celle de départ. Sinon, c'est qu'on a mal choisi.

Un exemple : le cas d'école, x e puissance x. On cherche I, l'intégrale de zéro à un de x e puissance x. On pose u égale x, donc u prime égale un ; et v prime égale e puissance x, donc v égale e puissance x. Alors I vaut le crochet de x e puissance x entre zéro et un, c'est-à-dire e, moins l'intégrale de zéro à un de e puissance x, qui vaut e moins un. On obtient e moins e moins un, c'est-à-dire un.

Un exemple : le mauvais choix. Avec le choix inverse, u égale e puissance x et v prime égale x, on aurait v égale x au carré sur deux, et l'intégrale restante deviendrait celle de x au carré sur deux fois e puissance x : plus compliquée que celle de départ. On revient alors en arrière, et on échange les rôles.

## Choisir u et v′

Le bon choix rend u prime plus simple que u, tout en gardant v facile à calculer. La règle mnémotechnique ALPES classe les fonctions dans l'ordre de priorité pour le rôle de u, celle qu'on dérive. Voici ses cinq rangs.

A, pour les fonctions arc, c'est-à-dire les fonctions réciproques comme arc tangente ou arc sinus : on les dérive, car leur dérivée est une fraction algébrique.

L, pour les logarithmes, comme logarithme de x ou logarithme de un plus x : on les dérive, car leur dérivée est une fraction simple.

P, pour les polynômes, comme x ou x au carré moins un : le degré baisse à chaque dérivation.

E, pour les exponentielles, comme e puissance x ou e puissance moins deux x : elles s'intègrent facilement, et prennent donc le rôle de v prime.

S, pour les sinus et cosinus, comme sinus de x ou cosinus de trois x : eux aussi s'intègrent facilement, et prennent le rôle de v prime.

Remarque : comment utiliser la règle. Dans le produit, la fonction qui arrive la première dans A, L, P, E, S joue le rôle de u. Pour x cosinus x, P vient avant S, donc u égale x. Pour x au carré logarithme de x, L vient avant P, donc u égale logarithme de x. Ce n'est qu'une aide : le vrai critère reste de savoir si l'intégrale restante est plus simple.

Un exemple : polynôme fois cosinus. On calcule l'intégrale de zéro à pi de x cosinus x, avec u égale x, u prime égale un, v prime égale cosinus x, et v égale sinus x. Le crochet de x sinus x entre zéro et pi est nul. Il reste moins l'intégrale du sinus de zéro à pi, qui vaut moins deux. Le résultat est moins deux.

Un exemple : logarithme fois polynôme. On calcule l'intégrale de un à e de x au carré logarithme de x, avec u égale logarithme de x, u prime égale un sur x, v prime égale x au carré, et v égale x au cube sur trois. Le crochet vaut e au cube sur trois. L'intégrale restante est celle de x au cube sur trois fois un sur x, c'est-à-dire de x au carré sur trois, qui vaut e au cube moins un, sur neuf. Le résultat est deux e au cube plus un, le tout sur neuf.

## Le « 1 » caché

Pour intégrer le logarithme ou l'arc tangente seuls, on les écrit comme un produit par un : u égale logarithme de x, et v prime égale un.

Un exemple : la primitive du logarithme. On pose u égale logarithme de x, u prime égale un sur x, v prime égale un, et v égale x. On obtient x logarithme de x, moins l'intégrale de x fois un sur x, c'est-à-dire moins x. Une primitive du logarithme est donc x logarithme de x moins x.

Un exemple : la primitive de l'arc tangente. On pose u égale arc tangente de x, u prime égale un sur un plus x au carré, v prime égale un, et v égale x. On obtient x arc tangente de x, moins l'intégrale de x sur un plus x au carré. Cette intégrale restante est une forme u prime sur u, vue au chapitre 4 : elle vaut un demi de logarithme de un plus x au carré. Une primitive de l'arc tangente est donc x arc tangente de x, moins un demi de logarithme de un plus x au carré.

## IPP répétées

Quand u est un polynôme de degré n, il faut n intégrations par parties pour le faire disparaître.

Un exemple : deux I P P pour x au carré e puissance x. Première I P P, avec u égale x au carré et v prime égale e puissance x : la primitive vaut x au carré e puissance x, moins l'intégrale de deux x e puissance x. Deuxième I P P, sur cette intégrale restante, avec u égale deux x et v prime égale e puissance x : elle vaut deux x e puissance x moins deux e puissance x. Au total, une primitive de x au carré e puissance x est x au carré moins deux x plus deux, le tout fois e puissance x. Vérification : en dérivant ce produit, on trouve deux x moins deux, fois e puissance x, plus x au carré moins deux x plus deux, fois e puissance x, ce qui donne bien x au carré e puissance x.

Remarque : un raccourci pour polynôme fois exponentielle. Pour intégrer P de x fois e puissance x, on peut chercher directement une primitive de la forme Q de x fois e puissance x, avec Q de même degré que P, et identifier les coefficients en dérivant : il faut que Q prime plus Q égale P.

## L’IPP « en boucle »

Avec e puissance a x fois cosinus de b x, ou e puissance a x fois sinus de b x, aucune des deux fonctions ne se simplifie en la dérivant. Deux I P P font réapparaître l'intégrale de départ, et on la trouve en résolvant une équation.

Un exemple : I égale l'intégrale de e puissance x cosinus x. Première I P P, avec u égale cosinus x et v prime égale e puissance x : I vaut e puissance x cosinus x, plus l'intégrale de e puissance x sinus x. Deuxième I P P sur cette intégrale, en gardant le même rôle pour l'exponentielle : u égale sinus x et v prime égale e puissance x. Elle vaut e puissance x sinus x, moins l'intégrale de e puissance x cosinus x, c'est-à-dire moins I. En remplaçant, on obtient I égale e puissance x cosinus x plus e puissance x sinus x moins I. On résout : I égale e puissance x fois cosinus x plus sinus x, le tout sur deux.

Attention : garder les mêmes rôles. Si, à la deuxième I P P, on choisit cette fois u égale e puissance x, on défait la première, et on retombe sur I égale I : c'est vrai, mais inutile.

Remarque : avec les complexes. On peut aussi écrire e puissance x cosinus x comme la partie réelle de e puissance un plus i, fois x, et intégrer cette exponentielle complexe. Une primitive est e puissance un plus i fois x, divisé par un plus i, dont la partie réelle redonne le résultat. C'est la méthode préférée en traitement du signal.

## Relations de récurrence

L'intégration par parties permet de relier une intégrale qui dépend d'un entier n à la même intégrale au rang n moins un, ou n moins deux.

Un exemple : les intégrales de Wallis. On pose W n égale l'intégrale de zéro à pi sur deux de sinus puissance n de x. On a W zéro égale pi sur deux, et W un égale un. Pour n supérieur ou égal à deux, on écrit sinus puissance n comme sinus puissance n moins un, fois sinus. On pose u égale sinus puissance n moins un de x, et v prime égale sinus x. Alors u prime vaut n moins un, fois sinus puissance n moins deux de x, fois cosinus x ; et v vaut moins cosinus x.

L'intégration par parties donne un crochet, qui est nul, plus n moins un fois l'intégrale de sinus puissance n moins deux fois cosinus carré. En remplaçant cosinus carré par un moins sinus carré, on obtient W n égale n moins un, fois W n moins deux moins W n. D'où la relation de récurrence : W n égale n moins un sur n, fois W n moins deux.

Par exemple, W deux vaut un demi fois pi sur deux, c'est-à-dire pi sur quatre. W trois vaut deux tiers. Et W quatre vaut trois quarts fois pi sur quatre, c'est-à-dire trois pi sur seize.

## Exercices

Premier exercice, de niveau facile : une seule I P P. Calculer l'intégrale de zéro à pi sur deux de x sinus x, l'intégrale de un à e du logarithme, et l'intégrale de zéro à un de x e puissance moins x. Mettez sur pause pour chercher.

La méthode : dans les trois cas, u est la fonction qu'on dérive, x ou logarithme de x. Pour la première, avec u égale x et v égale moins cosinus x, le crochet est nul et il reste l'intégrale du cosinus, qui vaut un : le résultat est un. Pour la deuxième, on utilise la primitive x logarithme de x moins x : entre un et e, on trouve un. Pour la troisième, avec u égale x et v égale moins e puissance moins x, on trouve un moins deux sur e, environ 0,264.

Deuxième exercice, de niveau moyen : choisir u. Donner une primitive de x logarithme de x, de logarithme de x sur x au carré, et de x arc tangente de x. Mettez sur pause pour chercher.

La méthode : d'après la règle ALPES, u est le logarithme dans les deux premiers cas, et l'arc tangente dans le troisième. Pour x logarithme de x, avec v égale x au carré sur deux, on trouve x au carré sur deux logarithme de x, moins x au carré sur quatre. Pour logarithme de x sur x au carré, avec v prime égale x puissance moins deux et donc v égale moins un sur x, on trouve moins un plus logarithme de x, le tout sur x. Pour x arc tangente de x, avec v égale x au carré sur deux, il reste un demi de l'intégrale de x au carré sur un plus x au carré. On écrit cette fraction comme un moins un sur un plus x au carré, et on obtient finalement x au carré plus un, fois arc tangente de x, moins x, le tout sur deux.

Troisième exercice, de niveau moyen : deux I P P. Calculer l'intégrale de zéro à pi de x au carré cosinus x. Mettez sur pause pour chercher.

La méthode : une première I P P avec u égale x au carré et v égale sinus x. Le crochet est nul, et il reste moins deux fois l'intégrale de zéro à pi de x sinus x. Une deuxième I P P, avec u égale x et v égale moins cosinus x, donne cette intégrale : elle vaut pi. Le résultat est moins deux pi.

Quatrième exercice, de niveau difficile : en boucle. Calculer J, l'intégrale de zéro à pi de e puissance deux x sinus x. Mettez sur pause pour chercher.

La méthode : deux I P P en gardant l'exponentielle dans le rôle de v prime, puis résoudre une équation en J. La première, avec u égale sinus x et v égale e puissance deux x sur deux, a un crochet nul : J vaut moins un demi de K, où K est l'intégrale de zéro à pi de e puissance deux x cosinus x. La deuxième, sur K, avec u égale cosinus x, donne K égale moins e puissance deux pi plus un, sur deux, plus un demi de J. En remplaçant, on obtient cinq quarts de J égale e puissance deux pi plus un, sur quatre. Le résultat : J égale e puissance deux pi plus un, le tout sur cinq.

Cinquième exercice, de niveau difficile : une récurrence. Soit I n l'intégrale de zéro à un de x puissance n e puissance x. Montrer que I n égale e moins n fois I n moins un, pour n supérieur ou égal à un, puis calculer I trois. Mettez sur pause pour chercher.

La méthode : une I P P avec u égale x puissance n et v égale e puissance x. Le crochet vaut e, et l'intégrale restante est n fois I n moins un : on obtient bien la relation. Ensuite, on part de I zéro égale e moins un, et on applique la relation trois fois. I un vaut un, I deux vaut e moins deux, et I trois vaut six moins deux e, environ 0,563.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

L'intégration par parties : l'intégrale de a à b de u v prime égale le crochet de u v entre a et b, moins l'intégrale de a à b de u prime v.

Le choix de u, par la règle ALPES : arc, puis logarithme, puis polynôme, puis exponentielle, puis sinus et cosinus.

Les primitives obtenues par intégration par parties : celle du logarithme est x logarithme de x moins x ; celle de l'arc tangente est x arc tangente de x moins un demi de logarithme de un plus x au carré.

Polynôme fois exponentielle : une primitive de x e puissance x est x moins un, fois e puissance x ; une primitive de x au carré e puissance x est x au carré moins deux x plus deux, fois e puissance x.

En boucle : une primitive de e puissance x cosinus x est e puissance x fois cosinus plus sinus, sur deux ; une primitive de e puissance x sinus x est e puissance x fois sinus moins cosinus, sur deux.

Et les intégrales de Wallis : W n, l'intégrale de zéro à pi sur deux de sinus puissance n, vérifie W n égale n moins un sur n fois W n moins deux, avec W zéro égale pi sur deux, et W un égale un.
