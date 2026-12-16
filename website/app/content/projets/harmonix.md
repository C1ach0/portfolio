---
name: HarmonixJS
kicker: Framework TypeScript pour Discord.js
description: HarmonixJS est un écosystème TypeScript construit au-dessus de Discord.js pour développer des bots Discord maintenables. Il regroupe un coeur orienté décorateurs, une CLI, des plugins officiels, un kit UI autonome et une documentation exploitable par les développeurs comme par les assistants IA.
intro: >-
  HarmonixJS est un écosystème TypeScript construit au-dessus de Discord.js pour développer des
  bots Discord plus maintenables. Le projet rassemble un coeur orienté décorateurs, une CLI, des
  plugins officiels, un kit UI autonome et une documentation pensée pour les développeurs comme
  pour les assistants IA.
previewImage: https://avatars.githubusercontent.com/u/247443023?s=400&u=a5ee14f63343f440adb9f7d8ef302c33553635ee&v=4
date: "2026-06-30"
types: [Framework]
techs: [TypeScript, NodeJS, Discord, Reflect-Metadata]
devFrom: home
github: https://github.com/harmonixjs
website: https://harmonixjs.rosystudio.net
links:
  - label: GitHub
    url: https://github.com/harmonixjs
  - label: Documentation
    url: https://harmonixjs.rosystudio.net
stack:
  - icon: typescript
    name: TypeScript
  - icon: discord
    name: DiscordJS v14
  - icon: nodejs-light
    name: Node.js
  - icon: github-light
    name: GitHub
  - icon: npm-light
    name: NPM
schemaOrg:
  type: SoftwareSourceCode
  programmingLanguage: TypeScript
  runtimePlatform: Node.js
  publisher:
    "@type": Organization
    name: HarmonixJS
    url: https://github.com/harmonixjs
  dateCreated: "2025-12"
  datePublished: "2026-01"
  keywords: [framework, discord, discord.js, bot, handler, typescript, decorators, reflection, cli, plugins, ui, mcp]
---

::project-section
:::card-grid{cols="3"}
---
items:
  - icon: i-lucide-box
    title: Écosystème npm
    description: Un coeur framework, une CLI, un kit UI et des plugins officiels publiés comme packages séparés.
  - icon: i-lucide-braces
    title: API typée
    description: Des commandes, événements, composants, plugins et providers conçus pour conserver l'inférence TypeScript.
  - icon: i-lucide-terminal
    title: Workflow outillé
    description: Initialisation, génération, plugins, build, start, Docker et diagnostics depuis une même interface CLI.
---
:::
::

::project-section{gallery="left"}
---
images:
  - url: /images/projets/harmonix/harmonix-index.png
    alt: Présentation de l'index du framework
    description: Présentation de l'index utilisé pour initialiser un bot Discord avec HarmonixJS
  - url: /images/projets/harmonix/harmonix-command.png
    alt: Présentation de l'utilisation du décorateur Command
    description: Exemple de création d'une commande slash, prefix ou mixte avec le décorateur Command
  - url: /images/projets/harmonix/harmonix-event.png
    alt: Présentation de l'utilisation du décorateur Event
    description: Exemple de création d'un handler d'évènement typé
---
## Un coeur typé pour structurer les bots

Le package `@harmonixjs/core` organise un bot autour de commandes, événements, composants Discord et providers. L'objectif est de sortir du modèle du fichier unique et de fournir une architecture claire pour les bots qui grandissent.

Les commandes sont déclarées avec `Command()`. La même définition sert au décorateur de classe et au handler, ce qui permet d'inférer le contexte d'exécution : slash command, commande préfixée, commande mixte ou menu contextuel Discord.

:tile-list{:items='["Slash commands, prefix commands et commandes mixtes", "Menus contextuels utilisateur et message", "Handlers de boutons, selects et modals", "Providers pour isoler les services applicatifs"]'}
::

::project-section
---
images:
  - url: /images/projets/harmonix/harmonix-cli.png
    alt: Présentation de l'utilisation du CLI HarmonixJS
    description: Présentation de l'utilisation du CLI et des commandes disponibles pour créer, générer et diagnostiquer un bot Discord
  - url: /images/projets/harmonix/harmonx-plugins.png
    alt: Présentation des plugins disponibles pour HarmonixJS
    description: Voici les plugins possibles d'installer directement via le CLI HarmonixJS pour étendre les fonctionnalités du bot Discord
---
## Une CLI pour créer, générer et diagnostiquer

La CLI `@harmonixjs/cli` accompagne tout le cycle de vie d'une application : initialisation du projet, génération des handlers, ajout de plugins, compilation, démarrage et diagnostic de production.

:::command-list
---
items:
  - command: npx @harmonixjs/cli init my-bot
    description: Créer un projet HarmonixJS avec template, package manager, plugins et options Docker.
  - command: harmonix create command ban --subtype slash
    description: Générer un handler de commande avec les conventions du framework.
  - command: harmonix add quick-db
    description: Installer et configurer un plugin officiel dans l'application.
  - command: harmonix doctor --build
    description: Compiler et vérifier que la configuration est prête pour la production.
---
:::
::

::project-columns
#left
## Plugins et providers

HarmonixJS sépare les extensions réutilisables des services propres à l'application. Les plugins exposent des intégrations typées via `bot.plugins`, tandis que les providers gardent la logique métier dans des services accessibles via `bot.providers`.

:::card-grid{cols="2" compact}
---
items:
  - title: "@harmonixjs/core"
    description: Framework principal pour commandes, événements, composants, providers et plugins.
  - title: "@harmonixjs/cli"
    description: Création de projet, génération de handlers, plugins, diagnostics et workflows dev/build/start.
  - title: "@harmonixjs/ui"
    description: Vues et contrôles Discord autonomes pour HarmonixJS et les bots Discord.js classiques.
  - title: "@harmonixjs/express"
    description: Plugin HTTP pour exposer des endpoints API à côté du bot.
  - title: "@harmonixjs/i18n"
    description: Plugin de localisation runtime et commandes d'application Discord.
  - title: "@harmonixjs/shard"
    description: Helpers de sharding pour accompagner les bots Discord amenés à grandir.
---
:::

#right
## Un kit UI autonome

Le package `@harmonixjs/ui` permet de composer des interfaces Discord avec des vues, embeds, composants V2, paginations, menus de sélection, recherches, actions et modals.

Il fonctionne avec HarmonixJS, mais reste utilisable dans un bot Discord.js classique. Ce choix rend l'écosystème plus ouvert : le framework peut rester léger, pendant que les projets qui ont besoin d'interactions riches disposent d'une base dédiée.

:::info-card{title="Principe retenu"}
Composer une seule vue stateful plutôt que multiplier des classes fermées pour chaque cas : paginator, select searchable, boutons d'action ou modal.
:::
::

::project-columns
#left
## Documentation et usage par IA

La documentation HarmonixJS expose des pages classiques, mais aussi des entrées dédiées aux assistants : `/llms.txt`, `/llms-full.txt` et un endpoint `/mcp`. Ces points d'accès décrivent les packages, les commandes CLI, les exemples et les pages canoniques de documentation.

:::link-list
---
items:
  - label: Introduction
    href: https://harmonixjs.rosystudio.net/guide/introduction
  - label: Commandes
    href: https://harmonixjs.rosystudio.net/core/commands
  - label: Plugins
    href: https://harmonixjs.rosystudio.net/plugins/overview
  - label: UI Kit
    href: https://harmonixjs.rosystudio.net/ui/overview
  - label: CLI
    href: https://harmonixjs.rosystudio.net/cli/overview
  - label: Contexte IA
    href: https://harmonixjs.rosystudio.net/llms-full.txt
---
:::

#right
## Ce que le projet m'a apporté

HarmonixJS m'a permis de travailler sur un projet plus proche d'un produit développeur que d'un simple bot : API publique, typage avancé, génération de projet, publication npm, documentation, packages séparés et conventions de production.

:highlight-list{:items='["Concevoir une API développeur cohérente avec des contraintes fortes de typage.", "Découper un projet en packages npm maintenables et documentés séparément.", "Créer une CLI capable de générer, configurer et diagnostiquer une application.", "Penser une documentation exploitable par des humains, des LLMs et un serveur MCP."]'}
::

::project-footer
HarmonixJS est devenu un écosystème complet autour de Discord.js : un coeur typé, des outils de génération, des intégrations officielles, une documentation exploitable par les développeurs et une base pensée pour faire évoluer des bots Discord sans perdre en clarté.
::
