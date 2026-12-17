---
name: Foxpile
kicker: Logistique de régiment pour Foxhole
description: Foxpile est une plateforme de logistique pour Foxhole. Les régiments y partagent leurs stocks, leurs commandes et leurs plans de production, depuis le site, en jeu avec le Companion Windows ou directement sur Discord.
intro: >-
  Foxpile est la plateforme de logistique que je développe pour les régiments de Foxhole. Elle
  centralise ce que chaque joueur voit en jeu (stocks, commandes, production) pour que tout le
  régiment travaille sur les mêmes données.


  Le projet est en ligne et utilisé : à cette date, une trentaine de joueurs s'en servent,
  Companion compris, et trois régiments y sont inscrits.
banner: /images/projets/foxpile/home.webp
previewImage: /images/projets/foxpile/home.webp
date: dev
updatedAt: "2026-12-16"
status: en-cours
types: [Website, API, Application, Bot]
techs: [Java, Spring Boot, Nuxt, C#, Docker]
devFrom: home
role: Développeur full-stack
website: https://foxpile.zekai.me
links:
  - label: Site
    url: https://foxpile.zekai.me
  - label: Documentation
    url: https://foxpile.zekai.me/docs
  - label: Statut
    url: https://foxpile.zekai.me/status
  - label: FDE (GitHub)
    url: https://github.com/C1ach0/fde
stack:
  - icon: java-light
    name: Java 25
  - icon: spring-light
    name: Spring Boot 4
  - icon: mysql-light
    name: MariaDB
  - icon: nuxtjs-light
    name: Nuxt 4
  - icon: tailwindcss-light
    name: Tailwind CSS 4
  - icon: typescript
    name: TypeScript
  - icon: discord
    name: DiscordJS (HarmonixJS)
  - icon: cs
    name: C# / .NET 8
  - icon: docker
    name: Docker
  - icon: githubactions-light
    name: GitHub Actions
schemaOrg:
  type: WebApplication
  applicationCategory: GameApplication
  operatingSystem: Web, Windows
  url: https://foxpile.zekai.me
  dateCreated: "2026-08"
  keywords: [foxhole, logistique, régiment, spring boot, nuxt, discord, wpf, companion]
---

::project-section
:::card-grid{cols="3"}
---
items:
  - icon: i-lucide-users
    title: ~30 joueurs
    description: Utilisateurs actifs à cette date, sur le site et avec le Companion.
  - icon: i-lucide-shield
    title: 3 régiments
    description: Régiments inscrits qui partagent leurs stocks et leurs commandes sur Foxpile.
  - icon: i-lucide-layers
    title: 3 dépôts
    description: La plateforme (API, site, bot), le Companion Windows et l'extracteur de données du jeu.
---
:::
::

::project-section{gallery="right"}
---
images:
  - url: /images/projets/foxpile/recipes-calculator.png
    alt: Calculateur de production de Foxpile
    description: Le calculateur de production. On choisit un objet et une quantité, Foxpile calcule toute la chaîne de fabrication et les ressources nécessaires.
---
## Le problème

Dans Foxhole, la logistique occupe une grande partie des joueurs : produire des munitions, remplir des stocks, livrer au front. Le jeu ne montre un stock qu'à celui qui se trouve devant. Les régiments s'organisent donc avec des tableurs et des messages Discord, qui sont faux dès que quelqu'un a joué.

Foxpile part de ce que le jeu enregistre déjà. Chaque joueur qui ouvre un stock en jeu le met à jour pour tout son régiment. Les commandes et les plans de production avancent seuls au fil des synchronisations.

## Ce que fait la plateforme

- **Stocks partagés** : chaque stock vu en jeu apparaît sur Foxpile avec son contenu, son propriétaire, sa date d'expiration et des objectifs de remplissage.
- **Commandes** : un membre demande des objets pour un stock précis. La progression se calcule toute seule pendant que les autres synchronisent.
- **Production** : un calculateur de chaînes de fabrication et des plans de production pour répartir le travail.
- **Régiments** : rôles, invitations, vérification en jeu, et regroupement des sous-régiments ou des coalitions.
- **Bilan de guerre** : à la fin de chaque guerre, un récapitulatif des livraisons, de la production et des missions, avec un classement.
::

::project-section{gallery="left"}
---
images:
  - url: /images/projets/foxpile/companion.png
    alt: Page de présentation du Foxpile Companion
    description: Le Companion, une application de la zone de notification Windows qui tourne à côté du jeu.
  - url: /images/projets/foxpile/bot.png
    alt: Page de présentation du bot Discord Foxpile
    description: Le bot Discord, pour consulter stocks, commandes et plans sans quitter le serveur du régiment.
---
## Trois façons d'y accéder

**Le site**, en Nuxt 4, regroupe les outils, l'espace du régiment et une documentation complète. Pour essayer Foxpile, on peut aussi importer ses fichiers de sauvegarde directement sur le site, sans rien installer.

**Le Companion** est une application Windows en C# et WPF. Il envoie les sauvegardes du jeu pendant que l'on joue, lit certaines informations affichées seulement à l'écran, et affiche en superposition les commandes et le plan de production du régiment. Il a sa propre authentification et des mises à jour signées.

Une première version du Companion était écrite en Node.js. La version actuelle est en .NET 8, avec un overlay attaché à la fenêtre du jeu.

**Le bot Discord** est construit avec [HarmonixJS](/projets/harmonix), mon framework pour Discord.js. Il envoie les alertes de stocks et de commandes dans les salons choisis, propose les commandes `/stock`, `/order` et `/plan`, et synchronise les rôles Discord avec ceux de Foxpile.
::

::project-section{gallery="right"}
---
images:
  - url: /images/projets/foxpile/status.png
    alt: Page de statut publique de Foxpile
    description: La page de statut publique. Chaque service est vérifié toutes les minutes, avec 90 jours d'historique.
---
## Architecture

- **API** : Spring Boot 4.1 sur Java 25, avec MariaDB. Elle lit les sauvegardes du jeu, gère l'authentification Steam et Discord, et pousse les mises à jour en temps réel au site par Server-Sent Events.
- **Site** : Nuxt 4, Nuxt UI et Tailwind 4. Le serveur Nitro relaie les appels vers l'API, qui n'est jamais exposée directement.
- **Données du jeu** : [FDE](https://github.com/C1ach0/fde) (Foxhole Data Extractor) installe le jeu avec SteamCMD, lit ses archives `.pak` avec CUE4Parse et produit le catalogue des objets, des recettes et des icônes. Foxpile le récupère automatiquement à chaque mise à jour du jeu.
- **Déploiement** : Docker Compose sur Coolify, avec un healthcheck sur chaque service et une CI GitHub Actions.

La page `/status` vérifie chaque minute le site, l'API, la base de données, chaque shard du bot et les services externes dont Foxpile dépend (API de guerre de Foxhole, Steam, Discord). Les incidents s'ouvrent et se ferment automatiquement.
::

::project-footer
Foxpile est mon projet le plus complet à ce jour : une API Java, un site Nuxt, une application Windows, un bot Discord et un pipeline de données. Il a aussi de vrais utilisateurs, avec les retours et les bugs qui vont avec.
::
