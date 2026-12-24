# Publicité par IA et réaction du public

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Une meilleure note moyenne signifie-t-elle que la majorité préfère la nouvelle publicité ?

Une équipe teste deux publicités pour le même sac de voyage, l’une générique et l’autre personnalisée par IA. Deux panels appariés les voient dans des ordres inverses. Comparez les premières impressions aux notes données après avoir vu les deux publicités.

[Ouvrir le laboratoire](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/personalised-advertising-lab/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*  
Kim Phuc Tran · **En cours d’évaluation**

[![Effet du protocole sur l’écart de notes](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=fr)

### Origine de la recherche

Le programme sur l’IA et la science des données dans la mode a débuté en **2019**. Une campagne plaît-elle à un large public, ou sa moyenne progresse-t-elle grâce à quelques réactions très favorables ?

## Première expérience

Dans le scénario d’ordre inversé, faites passer de 80 % à 20 % la part du public voyant la publicité générique en premier. Quel écart change de signe ? Supprimez ensuite le bonus de la deuxième publicité.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Écart moyen apparié | Préfèrent la publicité personnalisée | Effet de l’ordre | Interprétation |
|---|---:|---:|---:|---|
| Minorité enthousiaste | +0.400 | 40% | 0.50 pts | Meilleure moyenne sans majorité pour la publicité personnalisée |
| Large attrait | +0.500 | 75% | 0.50 pts | La majorité préfère la publicité personnalisée |
| Ordre inversé | +0.400 | 40% | 2.00 pts | L’écart global et celui de la première exposition sont de signes opposés |

L’écart moyen est de +0.650 quand la publicité générique passe en premier et de +0.150 dans l’ordre inverse. Les premières impressions seules donnent +0.400. Après pondération, 60 % préfèrent la publicité générique et 0 % donnent la même note.

## Question de recherche et hypothèses

Évaluation de la publicité personnalisée par IA. L’exercice distingue l’ampleur de la variation de note, la part du public préférant un message et la sensibilité de la comparaison à l’ordre de présentation.

```text
First exposure Δ = r × gain − (0.8 − r)   •   Paired mean = Δ + (2g − 1) × bonus
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Public réceptif | 0–80 % | 30 % |
| Gain du groupe réceptif | 0.5–4 pts | 3 pts |
| Bonus de la deuxième publicité | 0–1.5 pts | 0.25 pts |
| Publicité générique en premier | 0–100 % | 50 % |

Chaque panel simulé a la même composition. À la première exposition, tous donnent 4 sur 10 à la publicité générique. Pour la publicité personnalisée, la fraction r gagne le nombre de points indiqué, 20 % gardent la même note et les autres perdent un point. Les deux publicités bénéficient du même bonus en deuxième position.

La fraction g pondère le panel voyant la publicité générique en premier. La préférence exige une note strictement supérieure au sein de la paire. Les égalités restent au dénominateur. Même aux extrêmes, la première exposition est comparée entre deux panels distincts. Les notes seules ne permettent pas de conclure sur les achats ou le chiffre d’affaires.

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
