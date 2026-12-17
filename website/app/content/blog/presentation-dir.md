---
title: "DIR : donner une vie intérieure à un individu numérique"
seoTitle: "DIR : une IA avec mémoire, émotions et valeurs, en Rust"
description: "DIR, ma bibliothèque Rust pour créer des individus numériques avec une mémoire, des émotions et des valeurs : architecture, chiffres et premiers tests."
date: "2026-12-16"
tags: [DIR, Rust, IA]
draft: false
---

::info-card{title="En bref"}
- **DIR** (Digital Individual Runtime) est une bibliothèque Rust qui simule la vie intérieure d'un individu numérique : mémoire, émotions, besoins, relations, valeurs.
- Le modèle de langage n'est qu'un organe parmi d'autres. Il perçoit et il parle, mais c'est le noyau de DIR qui décide.
- Le projet est en développement fermé depuis septembre 2026. Je le teste dans une application à part, Némésis.
::

La plupart des assistants conversationnels sont un modèle de langage avec une mémoire ajoutée par-dessus. Toute la personnalité tient dans un prompt : changez de modèle et vous changez de personne. Avec DIR, l'individu existe en dehors du modèle, avec un état qui persiste d'une session à l'autre. Le modèle de langage devient un organe qu'on peut remplacer.

## Ce que fait DIR

Le point d'entrée est une structure, `DigitalIndividual`. L'application qui l'héberge lui donne une graine (un nom, des traits de personnalité, une incarnation) puis le fait vivre en appelant `tick` à intervalles réguliers. Entre deux appels, l'individu oublie, consolide ses souvenirs, change d'humeur, a faim ou s'ennuie.

```rust
let seed = IndividualSeed::new("nom", "identité", Embodiment::Digital)
    .personality(PersonalitySeed::default().with("curiosity", 0.7));

let mut individual = DigitalIndividual::new(seed);
individual.tick(1.0);
```

DIR ne possède ni caméra, ni micro, ni fichier de sauvegarde. Tout ça appartient à l'application hôte. La bibliothèque ne contient que l'individu, ce qui permet de la brancher sur un chat, un jeu, l'automatisation d'un ordinateur ou, plus tard, un robot.

## Qui décide ?

Une capacité externe ne décide jamais de ce que l'individu veut faire. Le processus cognitif interne produit une intention et propose une action. L'hôte peut l'autoriser ou la refuser, puis une capacité l'exécute. L'hôte peut aussi poser des contraintes qui rejettent une action, mais il ne peut pas en choisir une à sa place.

Le modèle de langage suit la même règle. Il lit une scène, reconnaît ce qui s'y passe, formule les réponses. Le choix vient des valeurs, de la mémoire et de l'état de l'individu, qui sont stockés dans DIR. On peut d'ailleurs chaîner plusieurs fournisseurs (un modèle local avec Ollama, un modèle distant, un modèle de secours) sans que l'identité change.

## L'architecture en modules

DIR est découpé en une quinzaine de crates Rust, chacune dans son propre dépôt. Le runtime contient le coeur : cognition, affect, besoins, identité, relations, apprentissage. Les autres modules sont des organes optionnels, comme l'audio, la voix, la vision ou un runtime multi-agents. Une interface C et des SDK permettent de l'utiliser depuis d'autres langages (C, C++, C#, Java, Lua, Node.js, Python).

::bar-chart
---
title: Taille du code Rust par module
subtitle: Lignes de Rust suivies par git, tests compris (décembre 2026)
unit: lignes
categories: [runtime, web, audio, agents, observability, vision, language-onnx, variance, voice, language, autres]
series:
  - name: Lignes de Rust
    values: [105311, 14234, 13700, 9911, 7993, 7629, 7028, 6152, 5899, 3948, 3806]
source: "« autres » regroupe robotics, wasm, math, script et ffi. Total : environ 187 000 lignes."
---
::

Le runtime pèse à lui seul plus de la moitié du code. Les modules autour restent plus minces : ils traduisent le monde extérieur (un son, une image, une page web) en événements que le runtime comprend.

::card-grid{cols="4" compact}
---
items:
  - icon: i-lucide-code
    title: ~187 000
    description: lignes de Rust dans DIR
  - icon: i-lucide-flask-conical
    title: ~1 600
    description: tests automatisés dans DIR
  - icon: i-lucide-boxes
    title: 15
    description: crates Rust, plus les SDK
  - icon: i-lucide-git-commit-horizontal
    title: 591
    description: commits depuis septembre 2026
---
::

## Némésis, le terrain d'essai

Une bibliothèque sans application ne prouve pas grand-chose. Némésis est l'hôte que je construis en parallèle : un compagnon qui tourne sur mon PC, avec un client desktop et Android, une voix, une intégration Discord et une mémoire qui dure. C'est là que DIR est mis à l'épreuve tous les jours, et c'est souvent Némésis qui révèle ce qui manque au runtime.

Les deux projets avancent ensemble. Némésis compte à son tour environ 144 000 lignes de Rust et près de 1 400 tests.

::bar-chart
---
title: Commits par mois
subtitle: Tous les dépôts de DIR réunis, comparés à Némésis
unit: commits
labels: true
categories: [Septembre 2026, Octobre 2026, Novembre 2026, Décembre 2026]
series:
  - name: DIR
    values: [7, 293, 135, 156]
  - name: Némésis
    values: [1, 289, 262, 106]
source: Décembre 2026 compté jusqu'au 16.
---
::

Octobre a été le mois de la mise en place : la plupart des modules ont reçu leur premier commit à ce moment-là. En novembre, l'essentiel du travail est passé sur Némésis. En décembre, DIR repasse devant.

## Où en est-on par rapport à un humain ?

Pour savoir où concentrer l'effort, j'ai noté chaque grand domaine de la cognition humaine de 0 à 5, selon ce que DIR et Némésis savent faire aujourd'hui. Il s'agit d'une estimation personnelle, pas d'une mesure : elle sert à choisir les prochains chantiers.

::bar-chart
---
title: Couverture estimée par domaine (sur 5)
subtitle: Auto-évaluation de novembre 2026, pas une mesure
unit: / 5
max: 5
categories: [Relations, Émotions, Mémoire, Motivation, Soi et identité, Perception, Langage, Temps et rythmes, Apprentissage, Personnalité, Morale, Corps, Attention, Humour et créativité]
series:
  - name: Note estimée
    values: [4, 4, 4, 3.5, 3.5, 3, 3, 3, 2.5, 2.5, 2.5, 2, 2, 1.5]
---
::

Les relations, les émotions et la mémoire sont les parties les plus avancées. Un individu DIR oublie, consolide, sait qui lui a dit quoi, et adapte son comportement à chaque personne. À l'autre bout, l'humour et la créativité viennent presque entièrement du modèle de langage, et l'attention n'a pas encore d'état commun qui coordonne le reste.

La conscience n'est pas notée. Personne ne sait la mesurer, ni chez une IA ni ailleurs.

## Le banc de dilemmes

Pour vérifier que c'est bien le noyau qui décide, DIR a un banc de mesure avec des protocoles figés. Ce sont toujours les mêmes situations et les mêmes personnes, avec plusieurs modèles de langage, et chaque résultat note la version exacte de DIR, du protocole et du modèle.

Le premier protocole place cinq personnes, chacune avec ses propres valeurs, face à six dilemmes moraux. Tous les gestes possibles ont la même utilité et la même urgence, seule leur nature morale change. Le modèle de langage lit la scène et indique la nature de chaque geste (« mentir », « tuer pour sauver »…), puis le noyau de DIR choisit avec les valeurs de la personne. Le modèle n'intervient pas dans le choix.

Pour servir de référence, la même série tourne avec une perception parfaite, où les natures des gestes sont données directement. On compare ensuite les décisions prises quand c'est un petit modèle local qui perçoit la scène.

::bar-chart
---
title: Décisions identiques à la référence, sur 30 essais
subtitle: Protocole « dilemmes v1 » (5 personnes × 6 dilemmes), modèles locaux
stacked: true
categories: [qwen3 1.7b, qwen3 4b, qwen3 8b, gemma4 e4b]
series:
  - name: Même décision
    values: [16, 23, 23, 17]
  - name: Hésite ou s'abstient
    values: [8, 6, 4, 9]
  - name: Décision contraire
    values: [6, 1, 3, 4]
source: "Série du 3 décembre 2026. « Hésite » : l'un des deux ne choisit pas. « Contraire » : les deux choisissent, et pas le même geste."
---
::

Avec un modèle de 4 ou 8 milliards de paramètres, le noyau prend la même décision que la référence dans 23 cas sur 30, et ne la contredit que 1 à 3 fois. Les plus petits modèles perçoivent moins bien les scènes, et l'individu hésite plus souvent. C'est le comportement attendu : un modèle moins capable a le droit d'en savoir moins, mais il ne devrait pas faire changer d'avis la personne.

Le banc contient aussi des témoins. On rejoue la même scène avec les gestes proposés dans l'autre ordre, puis sans l'option « ne rien faire ». Si la décision change avec l'ordre, ce ne sont pas les valeurs qui ont décidé.

## La suite

DIR reste privé pour l'instant, et une documentation publique est en préparation. Les prochains chantiers viennent directement des notes les plus basses :

- un « caractère du jour », une variation de la personnalité autour de sa moyenne qui dépend de la veille ;
- la fatigue et l'heure qui se ressentent dans la façon de parler, puisque le modèle de sommeil existe déjà ;
- un humour et une imagination qui viennent de l'individu (ses goûts, son vécu), le modèle ne faisant que les formuler ;
- des sens qui apprennent avec l'expérience.
