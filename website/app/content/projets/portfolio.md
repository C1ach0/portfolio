---
name: Portfolio
headline: Mon Portfolio
description: Ce portfolio est un projet que j'ai développé pour présenter mes compétences, mes projets et mon expérience de manière interactive et moderne. Construit avec TypeScript et Nuxt, il mets en avant mes capacités à créer des interfaces réactives et performantes.
intro: >-
  Ce portfolio est un espace personnel conçu comme une vitrine évolutive de mon parcours de
  développeur. Il regroupe une sélection de projets réalisés au fil de mon apprentissage et de mes
  expériences professionnelles. À travers cette plateforme et son blog intégré, je partage mes
  réalisations, ma méthodologie de travail, mes réflexions techniques et les compétences que j'ai
  développées. Chaque projet présenté illustre une problématique concrète, une solution technique
  apportée et une progression continue.
previewImage: /__og-image__/image/og.png
date: "2025-08-27"
types: [Website]
techs: [TypeScript, Nuxt, TailwindCss]
devFrom: home
github: https://github.com/c1ach0/portfolio
website: https://maxence-bessi.com
links:
  - label: Github
    url: https://github.com/c1ach0/portfolio
stack:
  - icon: typescript
    name: TypeScript
  - icon: nuxtjs-light
    name: Nuxt
  - icon: tailwindcss-light
    name: TailwindCSS
  - icon: github-light
    name: GitHub
  - icon: docker
    name: Docker
schemaOrg:
  type: CreativeWork
  dateCreated: "2025-12"
  datePublished: "2026-03"
  keywords: [website, portfolio, cv, présentation, Maxence Bessi, Bessi, Développement, Informatique]
---

::project-section{gallery="left"}
---
images:
  - url: /images/projets/portfolio/landingpage.webp
    alt: Page d'accueil de ce site (portfolio)
    description: Page d'accueil de ce site
---
## Présentation du projet

Ce portfolio a été pensé comme un projet à part entière, avec les mêmes exigences qu'une application en production. Il centralise mes réalisations tout en illustrant ma capacité à concevoir des interfaces modernes, performantes et évolutives.

Au-delà de l'aspect visuel, l'accent a été mis sur une architecture front-end robuste, une expérience utilisateur fluide, ainsi que sur l'optimisation et l'accessibilité. L'ensemble a été structuré pour être maintenable dans le temps et facilement extensible.
::

::project-section
---
images:
  - url: /__og-image__/image/projets/ensmbpn-gipe/og.png
    alt: Exemple d'image de prévisualisation Open Graph générée dynamiquement à partir des données récupérées
    description: Exemple d'image de prévisualisation Open Graph générée dynamiquement à partir des données récupérées
  - url: /images/projets/portfolio/ssr_image.webp
    alt: Mise en place de l'affichage Open Graph
    description: Mise en place de l'affichage Open Graph dynamiquement
---
## Optimisation SEO

Le projet repose sur Nuxt 3 afin de bénéficier du Server-Side Rendering (SSR) et d'une optimisation SEO native, améliorant significativement les performances et la visibilité.

L'interface est construite avec TailwindCSS, favorisant rapidité d'itération et cohérence visuelle. L'application est organisée en composants réutilisables (cartes projets, galerie dynamique, layout global), assurant une base maintenable et évolutive.

Une attention particulière a été portée à la gestion des performances et à l'expérience utilisateur, notamment à travers l'optimisation du chargement des ressources, la gestion des états d'interface et la fluidité de navigation entre les différentes sections.

Le référencement est également renforcé par l'utilisation de données structurées (schema.org), permettant d'améliorer la compréhension du contenu par les moteurs de recherche et d'optimiser l'affichage des résultats.
::

::project-section{gallery="left"}
---
images:
  - url: /images/projets/portfolio/projects_page.webp
    alt: Affichage de la page projets
    description: Présentation de la page projets, où se trouvent tous les projets disponibles, générés automatiquement à partir des fichiers Markdown
---
## Présentation des projets

Chaque projet est rédigé dans un fichier Markdown grâce à Nuxt Content. Les informations du projet (dates, technologies, liens, données SEO) sont décrites en en-tête du fichier, et le contenu de la page utilise des composants Vue directement depuis le Markdown.

Ce choix permet de garder le même design pour toutes les pages tout en rendant l'ajout d'un nouveau projet aussi simple que la création d'un fichier : la liste des projets, la page dédiée, l'image Open Graph et le sitemap sont générés automatiquement.

Une approche avec base de données aurait nécessité une interface d'administration et une gestion supplémentaire, sans réel gain dans ce contexte. Le contenu reste versionné avec le code et publié par le même pipeline.
::

::project-section
---
images:
  - url: /images/projets/portfolio/cicd_github.webp
    alt: Pipeline CI/CD sur Github
    description: Exemple de résultat suite à une nouvelle mise à jour reçue sur GitHub
---
## Mise en ligne

Afin de simplifier le déploiement de l'application, j'ai choisi d'utiliser Docker, ce qui me permet de créer une image reproductible et de la déployer rapidement sur mon serveur.

Pour automatiser ce processus, j'ai mis en place un pipeline GitHub. À chaque mise à jour sur la branche principale, celui-ci récupère les dernières modifications, construit une nouvelle image Docker, puis déclenche automatiquement le redéploiement en appelant une API sur mon serveur.
::

::project-section{centered narrow}
## Blog et statistiques

Le portfolio intègre désormais un blog technique, lui aussi écrit en Markdown. Un petit serveur Nitro, embarqué dans l'application, comptabilise les vues de chaque article sans service externe.
::

::project-footer
Ce projet reflète ma manière de travailler : structurer, optimiser, itérer et améliorer continuellement. Il évoluera au même rythme que mes compétences et mes expériences.
::
