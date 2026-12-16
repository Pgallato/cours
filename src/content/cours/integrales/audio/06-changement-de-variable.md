---
source: 1755e8106407003babcdb72c23a11a43537dbb1f
---

## L’idée

Une intégrale peut être compliquée simplement parce qu'elle est écrite dans la mauvaise variable. Changer de variable, c'est renommer une partie de l'expression, par exemple t égale x au carré plus un, ou x égale sinus de thêta, pour faire apparaître une intégrale connue. C'est la version intégrale de la dérivation des fonctions composées, de la même façon que l'intégration par parties était la version intégrale de la dérivation d'un produit.

## La formule

Théorème : le changement de variable. Soit phi une fonction de classe C un sur l'intervalle de a à b, et f une fonction continue sur un intervalle qui contient les valeurs de phi. Alors l'intégrale de a à b de f de phi de x, fois phi prime de x, d x, est égale à l'intégrale de phi de a à phi de b de f de t d t.

Démonstration : soit F une primitive de f. La fonction F de phi de x a pour dérivée phi prime de x fois f de phi de x. Donc le membre de gauche vaut F de phi de b moins F de phi de a, qui est aussi la valeur du membre de droite.

En pratique, on n'applique pas la formule telle quelle : on suit un mode opératoire qui la fait apparaître naturellement.

Méthode : le mode opératoire, en cinq étapes. Un : poser t égale phi de x. Deux : différentier, d t égale phi prime de x d x, et exprimer d x, ou le bloc phi prime de x d x, en fonction de d t. Trois : changer les bornes ; quand x vaut a, t vaut phi de a, et quand x vaut b, t vaut phi de b. Quatre : tout réécrire en t ; il ne doit plus rester un seul x. Cinq : calculer la nouvelle intégrale.

Un premier exemple : I égale l'intégrale de zéro à un de x racine de x au carré plus un. On pose t égale x au carré plus un. Alors d t égale deux x d x, c'est-à-dire x d x égale d t sur deux. Pour les bornes, x égale zéro donne t égale un, et x égale un donne t égale deux. I devient l'intégrale de un à deux de racine de t, d t sur deux. Avec la primitive deux tiers de t puissance trois demis, on obtient deux racine de deux moins un, le tout sur trois, environ 0,609.

Attention aux trois oublis classiques. Premier oubli : ne pas changer les bornes, c'est-à-dire intégrer en t entre des valeurs de x. Deuxième oubli : le d x ; remplacer x par t sans transformer d x en d t sur phi prime de x, ou en psi prime de t d t. Troisième oubli : laisser des x dans l'intégrale en t ; elle n'a alors plus de sens.

Remarque : le lien avec la reconnaissance de forme. L'exemple précédent était une forme u prime racine de u, vue au chapitre 4 : un demi de l'intégrale de deux x fois x au carré plus un puissance un demi donne un tiers de x au carré plus un, puissance trois demis. Toute reconnaissance de forme est un changement de variable fait de tête. Le changement de variable explicite devient indispensable quand la forme n'est pas évidente.

## Les deux sens

Il y a deux façons de poser le changement.

Le sens direct, t égale phi de x : on repère dans la fonction à intégrer un bloc phi de x accompagné de sa dérivée. C'est le cas de l'exemple précédent.

Le sens réciproque, x égale psi de t : on remplace x par une fonction bien choisie, et d x devient psi prime de t d t. C'est le sens qu'on utilise pour faire disparaître une racine, avec par exemple x égale sinus de thêta, ou x égale t au carré. Il faut alors que psi soit de classe C un, et que les nouvelles bornes alpha et bêta vérifient psi de alpha égale a, et psi de bêta égale b.

Un exemple dans le sens réciproque : le quart de disque. I égale l'intégrale de zéro à un de racine de un moins x au carré. On pose x égale sinus de thêta, avec thêta entre zéro et pi sur deux. Alors d x égale cosinus thêta d thêta, et racine de un moins sinus carré de thêta vaut cosinus de thêta, car le cosinus est positif sur cet intervalle. Pour les bornes, x égale zéro correspond à thêta égale zéro, et x égale un à thêta égale pi sur deux. I devient l'intégrale de zéro à pi sur deux de cosinus carré de thêta. On linéarise : cosinus carré vaut un plus cosinus de deux thêta, sur deux. On obtient pi sur quatre, plus un crochet en sinus de deux thêta qui est nul. Donc I vaut pi sur quatre : on retrouve l'aire du quart de disque de rayon un, annoncée au chapitre 1.

Attention au signe de la racine. Racine de cosinus carré de thêta, c'est la valeur absolue du cosinus de thêta, et pas le cosinus de thêta. On choisit donc l'intervalle de thêta pour que l'expression dans la valeur absolue soit de signe connu.

## Changements classiques

Voici les changements classiques à essayer, selon ce que contient la fonction à intégrer.

Si elle contient racine de a x plus b, on essaie t égale racine de a x plus b : alors x égale t au carré moins b, sur a, et il n'y a plus de racine.

Si elle contient e puissance x partout, on essaie t égale e puissance x, avec d x égale d t sur t : on obtient une fraction rationnelle en t.

Si elle contient logarithme de x et un sur x, on essaie t égale logarithme de x, car d t égale d x sur x.

Si elle contient racine de un moins x au carré, on essaie x égale sinus de thêta, car un moins sinus carré, c'est cosinus carré.

Si elle contient racine de un plus x au carré, on essaie x égale sinus hyperbolique de u, ou x égale tangente de thêta, car un plus sinus hyperbolique carré, c'est cosinus hyperbolique carré.

Si elle contient un sur a carré plus x au carré, on essaie x égale a t : on se ramène à un sur un plus t au carré.

Enfin, si elle est de la forme f de sinus x fois cosinus x, on essaie t égale sinus x, car d t égale cosinus x d x.

Un exemple : une racine à faire disparaître. I égale l'intégrale de zéro à quatre de un sur un plus racine de x. On pose t égale racine de x, donc x égale t au carré, et d x égale deux t d t. Les bornes zéro et quatre deviennent zéro et deux. I devient l'intégrale de zéro à deux de deux t sur un plus t. On écrit cette fraction comme deux fois un moins un sur un plus t, et on intègre : I égale quatre moins deux logarithme de trois, environ 1,803.

Un exemple : l'exponentielle partout. I égale l'intégrale de zéro à logarithme de deux de un sur e puissance x plus un. Avec t égale e puissance x, d x égale d t sur t, et les bornes deviennent un et deux. I devient l'intégrale de un à deux de un sur t fois t plus un. On décompose cette fraction en un sur t moins un sur t plus un, et on intègre : on obtient logarithme de deux tiers moins logarithme de un demi, c'est-à-dire logarithme de quatre tiers. Cette décomposition est un premier exemple d'éléments simples, qu'on verra au chapitre 7.

Un exemple : la formule générale de l'arc tangente. Pour la primitive de un sur a carré plus x au carré, avec a positif, on pose x égale a t, et d x égale a d t. On obtient l'intégrale de a d t sur a carré fois un plus t au carré, qui vaut un sur a arc tangente de t. Une primitive est donc un sur a fois arc tangente de x sur a.

## Changements qui exploitent une symétrie

Un changement de variable affine bien choisi peut transformer une intégrale en elle-même, ou en son opposée.

Un exemple : le changement qui remplace x par a plus b moins x. I égale l'intégrale de zéro à pi sur deux de sinus x sur sinus x plus cosinus x. On pose t égale pi sur deux moins x. Alors d x égale moins d t, les bornes s'échangent, et sinus x devient cosinus t, tandis que cosinus x devient sinus t. En remettant les bornes dans l'ordre grâce au signe moins, I est aussi égale à l'intégrale de zéro à pi sur deux de cosinus t sur sinus t plus cosinus t. En additionnant les deux écritures de I, la fraction se simplifie en un : deux I vaut l'intégrale de un de zéro à pi sur deux, soit pi sur deux. Donc I vaut pi sur quatre, sans jamais chercher de primitive.

Remarque : la parité vue comme un changement de variable. Les propriétés de parité du chapitre 3 se démontrent avec t égale moins x. Pour f impaire, l'intégrale de moins a à zéro de f se transforme en l'opposée de l'intégrale de zéro à a de f.

## Exercices

Premier exercice, de niveau facile : le sens direct. Calculer à l'aide d'un changement de variable trois intégrales : l'intégrale de zéro à un de x au carré fois x au cube plus un, puissance quatre ; l'intégrale de un à e de logarithme de x au cube, sur x ; et l'intégrale de zéro à pi sur deux de cosinus x fois e puissance sinus x. Mettez sur pause pour chercher.

La méthode : repérer le bloc dont la dérivée est présente, le poser égal à t, puis changer les bornes. Pour la première, t égale x au cube plus un, d t égale trois x au carré d x, et les bornes deviennent un et deux : on obtient un tiers de l'intégrale de un à deux de t puissance quatre, soit trente et un quinzièmes. Pour la deuxième, t égale logarithme de x, d t égale d x sur x, et les bornes deviennent zéro et un : l'intégrale de t au cube vaut un quart. Pour la troisième, t égale sinus x, d t égale cosinus x d x, bornes zéro et un : on obtient e moins un.

Deuxième exercice, de niveau moyen : faire disparaître une racine. Calculer l'intégrale de zéro à un de x racine de un moins x, en posant t égale racine de un moins x. Mettez sur pause pour chercher.

La méthode : t au carré égale un moins x, donc x égale un moins t au carré, et d x égale moins deux t d t. Les bornes s'échangent : x égale zéro donne t égale un, et x égale un donne t égale zéro. Avec le signe moins, on remet les bornes dans l'ordre, et l'intégrale devient deux fois l'intégrale de zéro à un de t au carré moins t puissance quatre. Elle vaut deux fois un tiers moins un cinquième, soit quatre quinzièmes.

Troisième exercice, de niveau moyen : un changement trigonométrique. Calculer l'intégrale de zéro à un demi de un sur racine de un moins x au carré, de deux façons : avec le tableau des primitives, puis avec x égale sinus de thêta. Mettez sur pause pour chercher.

La méthode. Avec le tableau, une primitive est arc sinus, et l'intégrale vaut pi sur six. Avec x égale sinus de thêta, thêta va de zéro à pi sur six ; d x égale cosinus thêta d thêta, et racine de un moins x au carré égale cosinus thêta. L'intégrale devient celle de un, de zéro à pi sur six, qui vaut pi sur six. Les deux concordent : c'est d'ailleurs ainsi qu'on démontre la primitive arc sinus.

Quatrième exercice, de niveau moyen : l'exponentielle partout. Calculer l'intégrale de zéro à un de e puissance deux x sur e puissance x plus un. Mettez sur pause pour chercher.

La méthode : t égale e puissance x, d x égale d t sur t, et les bornes deviennent un et e. Après simplification, on intègre t sur t plus un, qu'on écrit un moins un sur t plus un. Le résultat est e moins un, moins logarithme de e plus un sur deux, environ 1,098.

Cinquième exercice, de niveau difficile : une symétrie cachée. Calculer I, l'intégrale de zéro à pi de x sinus x sur un plus cosinus carré de x. Indication : poser t égale pi moins x, puis utiliser la forme u prime sur un plus u au carré. Mettez sur pause pour chercher.

La méthode : avec t égale pi moins x, le sinus et le cosinus carré ne changent pas, d x égale moins d t, et les bornes s'inversent. Le facteur x devient pi moins t. On obtient I égale pi fois l'intégrale de zéro à pi de sinus t sur un plus cosinus carré de t, moins I. Donc deux I égale pi fois cette intégrale. Avec u égale cosinus t, c'est une forme moins u prime sur un plus u au carré, de primitive moins arc tangente du cosinus : entre zéro et pi, elle vaut pi sur deux. Finalement, deux I égale pi carré sur deux, et I égale pi carré sur quatre.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

La formule : l'intégrale de a à b de f de phi de x, fois phi prime de x, d x, égale l'intégrale de phi de a à phi de b de f de t d t.

Le mode opératoire : t égale phi de x ; d t égale phi prime de x d x ; les bornes deviennent phi de a et phi de b ; et il ne reste plus aucun x.

Les racines : pour racine de un moins x au carré, on pose x égale sinus de thêta ; pour racine de a x plus b, on pose t égale racine de a x plus b.

L'arc tangente généralisée : une primitive de un sur a carré plus x au carré est un sur a fois arc tangente de x sur a.

Et la symétrie : avec t égale a plus b moins x, l'intégrale de a à b de f de x est égale à l'intégrale de a à b de f de a plus b moins t.
