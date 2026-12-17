---
name: PNG Generation
headline: PNG Génération
description: PNG Generation est un service léger qui transforme des templates HTML, Vue ou React en images statiques. Il est utile pour générer des images Open Graph, des aperçus pour les réseaux sociaux, ou tout autre visuel personnalisé à partir de code. Le contenu généré peut être stylé avec Tailwind CSS, et des données dynamiques peuvent être injectées via des variables.
intro: >-
  Png Generation est un projet visant à simplifier la création d'images dynamiques à partir de
  technologies web standards telles que le HTML et le CSS, avec la possibilité d'utiliser
  TailwindCSS ainsi que des frameworks comme VueJS ou React. L'objectif est de permettre la
  génération d'images structurées et entièrement personnalisables en s'appuyant sur des outils
  familiers du développement frontend, sans recourir à des solutions plus complexes comme l'API
  Canvas. L'idée du projet est née à la suite de la découverte de Nuxt Og Image, qui met en avant
  la génération d'images dynamiques pour des usages tels que les cartes Open Graph, et a conduit
  au développement d'une solution plus générique, flexible et adaptée à différents contextes
  applicatifs.
banner: https://png-generation.maxence-bessi.com/banner.png
previewImage: https://png-generation.maxence-bessi.com/banner.png
date: "2025-07-31"
types: [API]
techs: [TypeScript, NestJS]
devFrom: home
github: https://github.com/c1ach0/png-generation
website: https://png-generation.maxence-bessi.com
links:
  - label: Github
    url: https://github.com/c1ach0/png-generation
  - label: Documentation
    url: https://png-generation.maxence-bessi.com
stack:
  - icon: typescript
    name: TypeScript
  - icon: nestjs-light
    name: NestJS
schemaOrg:
  type: CreativeWork
  description: Service léger qui transforme des templates HTML, Vue ou React en images statiques.
  dateCreated: "2025-12"
  datePublished: "2026-01"
  keywords: [api, generation, image, utils, service, micro-service]
---

::project-section{gallery="left"}
---
images:
  - url: /images/projets/png-generation/html_code.png
    alt: Présentation d'un script html simple
    description: Présentation d'un script html simple utilisé pour générer une image
  - url: /images/projets/png-generation/toapi_code.webp
    alt: Présentation de l'utilisation de l'API de création d'image
    description: Création d'une image à partir du script html et en faisant un appel vers l'API
---
L'utilisation du projet repose sur un principe simple : définir une structure d'image à l'aide de HTML et de CSS (ou TailwindCSS), comme pour n'importe quelle interface web. Le template peut être conçu avec des composants VueJS ou React afin de bénéficier d'une logique dynamique et d'un système de props pour personnaliser le rendu. L'image finale est ensuite générée à partir de ce rendu, permettant de produire des visuels cohérents, maintenables et facilement modifiables.

Côté API, l'intégration consiste à exposer un endpoint chargé de générer l'image à la demande. Les données sont transmises via des paramètres ou un corps de requête, injectées dans le template, puis converties en image au moment de l'appel. Cette approche permet de générer dynamiquement des visuels personnalisés (cartes, aperçus, certificats, bannières, etc.) tout en conservant une structure de code claire et proche des standards du développement frontend.
::

::project-footer
Ce projet illustre une volonté de proposer une approche moderne et accessible à la génération d'images dynamiques, en réutilisant des standards du développement frontend pour simplifier des problématiques habituellement techniques et complexes.
::
