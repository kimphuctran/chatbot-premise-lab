# Quand un LLM réutilise une correction

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Quand une correction utile rend-elle fausse une réponse jusque-là correcte ?

Un assistant lit des comptes fictifs. Une consigne pour exprimer une croissance en pourcentage peut fausser une réponse demandant une variation en points. Testez à quelle fréquence l’assistant devrait réutiliser ses indications sur des questions similaires.

[Ouvrir le laboratoire](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/llm-correction-lab/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*  
Kim Phuc Tran · **En cours d’évaluation**

[![Réponses correctes selon le nombre d’indications admises](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=fr)

### Origine de la recherche

Le projet de détection d’anomalies industrielles en ligne a débuté en **2020**. Nous suivons ici les réponses qu’un modèle de langage corrige grâce aux retours et les nouvelles erreurs qu’il introduit.

## Première expérience

Comparez les plafonds contraignants et l’échec du transfert sans changer les règles d’étalonnage. Combien de groupes modifiés la règle choisie tolère-t-elle avant de dépasser l’une des limites ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Indications admises | Réponses corrigées | Nouvelles erreurs | Interprétation |
|---|---:|---:|---:|---|
| Plafonds sans effet | 60 | 14 | 6 | Les plafonds ne changent pas la règle choisie |
| Plafonds contraignants | 50 | 14 | 3 | Les plafonds réduisent la réutilisation et restent respectés sur les nouveaux rapports |
| Échec du transfert | 50 | 9 | 10 | La règle choisie dépasse un plafond sur les nouveaux rapports |

Sans plafonds, la règle admet 60 indications. Avec plafonds, elle en admet 60. Sur les nouveaux rapports, 68 réponses sont correctes. Les nouvelles erreurs touchent 6 % des questions au total et 10 % des questions sur les unités.

## Question de recherche et hypothèses

Réutilisation des corrections dans les réponses aux questions financières. Cet exercice inspiré de HCLM compare deux règles ayant le même gain et la même pénalité. Une seule impose aussi des limites empiriques aux nouvelles erreurs.

```text
Score = fixes − penalty × new errors   •   Correct = 60 + fixes − new errors
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Pénalité par nouvelle erreur | 1–5 × | 1.5 × |
| Plafond global d’erreurs | 0–25 % | 10 % |
| Plafond d’erreurs d’unité | 0–50 % | 20 % |
| Groupes de questions modifiés | 0–10 sur 10 | 1 sur 10 |

Chaque jeu simulé contient dix groupes de dix questions classées par similarité avec les indications. Au départ, chaque groupe compte six réponses correctes, dont deux sur quatre pour les unités. Maximisez le score d’étalonnage pour déterminer combien de groupes de tête reçoivent des indications. En cas d’égalité, retenez le moins d’indications possible. La règle plafonnée limite aussi les nouvelles erreurs sur les 100 questions et sur les 40 questions d’unité.

Appliquez la règle choisie sans la modifier à de nouveaux rapports. Dans chaque groupe modifié, en commençant par le plus similaire, les indications réutilisées ne corrigent aucune réponse sur les unités et faussent les deux réponses jusque-là correctes sur les unités. Tous les autres résultats restent identiques. Ces décomptes appariés sont fictifs. Les plafonds d’étalonnage ne garantissent pas les résultats sur de nouveaux rapports.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
