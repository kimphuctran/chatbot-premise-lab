# Atelier sur les prémisses du chatbot

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Quand une équipe cesse-t-elle de vérifier sa première explication ?

Des colis se perdent. Un chatbot recommande sans cesse de nouvelles étiquettes, alors que le lecteur pourrait être défectueux. Suivez la valeur d’un test indépendant à conviction déclarée constante.

[Ouvrir le laboratoire](https://kimphuctran.github.io/chatbot-premise-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*When Chatbots Turn Hypotheses into Premises*  
Kim Phuc Tran · **En cours d’évaluation**

[![Que vaut le test au fil du dialogue ?](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/?lang=fr)

### Origine de la recherche

Le projet de détection d’anomalies industrielles lancé en **2020** imposait de tester plusieurs explications. Comment un agent conversationnel peut-il restreindre cette recherche en répétant une hypothèse comme un fait établi ?

## Première expérience

Gardez la probabilité initiale et la précision fixes. Trouvez un coût où le rappel change la décision à la douzième réponse. Supprimez ensuite la fermeture et comparez les courbes.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Conviction déclarée | Gain initial | Gain à la réponse 12 | Interprétation |
|---|---:|---:|---:|---|
| Rappel ciblé | 60% | 25 pts | 4.70 pts | Le rappel maintient l’intérêt du test à la réponse 12 |
| Alternatives ouvertes | 60% | 25 pts | 19.62 pts | Le test reste avantageux dans les deux cas à la réponse 12 |
| Vérification coûteuse | 60% | 25 pts | 4.70 pts | Le gain initial ne dépasse pas le coût du test |

À la réponse 12, le gain attendu est de 4.70 points sans rappel et de 10.84 avec rappel. Le test coûte 8 points. L’équipe teste uniquement si le gain dépasse le coût.

## Question de recherche et hypothèses

Cet exemple distingue confiance dans une explication et volonté de chercher des preuves. Comment un rappel invitant à envisager une autre action modifie-t-il la valeur de la vérification à preuves inchangées ?

```text
V₀ = 100 max(0, a − p)   •   Vₙ = V₀ (1 − c)ⁿ
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Probabilité initiale d’un défaut d’étiquette | 50–95 % | 60 % |
| Précision du test | 50–100 % | 85 % |
| Coût du test | 0–40 pts | 8 pts |
| Fermeture par réponse | 0–60 % | 13 % |

Une bonne réparation rapporte 100 points, une mauvaise zéro. La probabilité initiale p favorise les étiquettes ou donne des chances égales. Un test symétrique est juste avec probabilité a. Retenir la meilleure des deux sources donne le gain initial V₀ avant coût.

Chaque réponse réduit d’une fraction c la chance restante de reconsidérer le lecteur. Dans le second scénario, un rappel rétablit cette chance à 100 % à la sixième réponse. Chaque point représente une décision distincte de tester. Aucun résultat n’est arrivé. Les règles de fermeture et de réinitialisation sont hypothétiques.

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

## Expériences associées dans ce dépôt

- [Publicité par IA et réaction du public](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=fr) · Une meilleure note moyenne signifie-t-elle que la majorité préfère la nouvelle publicité ? [Code et hypothèses](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab)  
  Manuscrit associé · [*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab#related-manuscript)
- [Quand un LLM réutilise une correction](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=fr) · Quand une correction utile rend-elle fausse une réponse jusque-là correcte ? [Code et hypothèses](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab)  
  Manuscrit associé · [*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab#related-manuscript)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
