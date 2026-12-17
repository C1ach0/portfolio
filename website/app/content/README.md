# Contenu du site (projets et blog)

Tout le contenu est écrit en Markdown et lu par [Nuxt Content](https://content.nuxt.com).
Ajouter un fichier suffit : la page, les listes, l'image Open Graph et le sitemap sont générés automatiquement.

```
content/
├── projets/<slug>.md   → https://maxence-bessi.com/projets/<slug>
└── blog/<slug>.md      → https://maxence-bessi.com/blog/<slug>
src/public/images/projets/<slug>/   → images des projets (/images/projets/<slug>/...)
src/public/images/blog/<slug>/      → images des articles (/images/blog/<slug>/...)
```

Le `<slug>` est le nom du fichier : minuscules, chiffres et tirets (`mon-projet.md`).
Les champs disponibles sont décrits et typés dans [`content.config.ts`](../content.config.ts).

> Ce fichier README n'est lu par aucune collection : il n'apparaît pas sur le site.

---

## Ajouter un projet

1. Copier les captures dans `src/public/images/projets/<slug>/`.
   Images en WebP, 1600 px de large au plus (une capture PNG pèse souvent 5 à 10 fois plus) :
   `ffmpeg -i capture.png -vf "scale='min(1600,iw)':-2" -map_metadata -1 -c:v libwebp -quality 82 capture.webp`
   (`-map_metadata -1` retire aussi les données EXIF, dont la position GPS des photos de téléphone).
2. Créer `content/projets/<slug>.md` :

```md
---
name: Mon Projet                      # nom court (cartes, SEO)
headline: Mon Projet - sous-titre     # titre de la page (optionnel, sinon name)
kicker: Application web               # petite ligne au-dessus du titre (optionnel)
description: Description courte affichée sur les cartes et en meta description.
intro: >-
  Texte d'introduction sous le titre.
  Une ligne vide crée un nouveau paragraphe.
banner: /images/projets/mon-projet/banniere.png     # optionnel
previewImage: /images/projets/mon-projet/apercu.png # cartes + accueil
date: "2026-12-04"                    # ou "dev" si en cours
updatedAt: "2026-12-10"               # optionnel : dernière vraie mise à jour de la page (sitemap)
types: [Website, API]
techs: [TypeScript, Nuxt]             # 5 max sur les cartes
devFrom: home                         # home | school | company
locationName: Entreprise              # optionnel
sndName: Service                      # optionnel
workingHours: 120                     # optionnel
role: Développeur full-stack          # optionnel
teamSize: 3                           # optionnel (1 = projet solo)
status: maintenu                      # optionnel : en-cours | termine | maintenu | archive
github: https://github.com/...
website: https://...
links:                                # boutons sous le titre
  - label: GitHub
    url: https://github.com/...
stack:                                # badges (icônes : https://icones.js.org/collection/skill-icons)
  - icon: typescript
    name: TypeScript
schemaOrg:                            # données structurées (optionnel)
  type: SoftwareApplication           # CreativeWork par défaut
  dateCreated: "2026-01"
  keywords: [web, nuxt]
draft: false                          # true = visible seulement en local (npm run dev)
---

::project-section{gallery="left"}
---
images:
  - url: /images/projets/mon-projet/capture.png
    alt: Texte alternatif
    description: Légende affichée en plein écran
---
## Titre de la section

Paragraphe de texte...
::

::project-footer
Conclusion du projet.
::
```

### Blocs disponibles dans les pages projet

| Bloc | Rendu |
| --- | --- |
| `::project-section` | Section texte. Avec `images:` → texte + galerie sur 2 colonnes (`gallery="left"` ou `"right"`). Options sans image : `{centered}`, `{centered narrow}` |
| `::project-columns` avec `#left` / `#right` | Deux colonnes de texte |
| `:::card-grid{cols="3"}` + `items` (icon, title, description) | Grille de cartes, `compact` pour une version plus petite |
| `:tile-list{:items='["A", "B"]'}` | Points sous forme de tuiles |
| `:::command-list` + `items` (command, description) | Liste de commandes |
| `:::link-list` + `items` (label, href) | Liste de liens externes |
| `:highlight-list{:items='["A", "B"]'}` | Points avec bordure rose |
| `:::info-card{title="..."}` | Encadré |
| `::image-grid{title="..."}` + `images` | Grille d'images (3 colonnes) |
| `::project-footer` | Conclusion centrée |
| `` `code` `` | Rendu en badge (comme les UKbd) |
| `---` | Séparateur |

Les composants sont dans `src/components/content/` (exemples en tête de chaque fichier).
Un bloc imbriqué dans un autre prend un `:` de plus (`::project-section` → `:::card-grid`).
Dans `:items='[...]'`, éviter les apostrophes `'` (utiliser `’` ou un bloc `items:` en YAML).

Exemples complets : [`harmonix.md`](projets/harmonix.md), [`ensmbpn-gipe.md`](projets/ensmbpn-gipe.md).

---

## Écrire un article de blog

Créer `content/blog/<slug>.md` :

```md
---
title: Titre de l'article
description: Résumé affiché sur la liste, en meta description et sur l'image Open Graph.
date: "2026-12-04"
updatedAt: "2026-12-10"     # optionnel
tags: [Nuxt, DevOps]
cover: /images/blog/mon-article/cover.png   # optionnel
project: portfolio          # optionnel : slug d'un projet lié (lien dans les deux sens)
draft: true                 # true = visible seulement en local
---

Contenu en Markdown classique : titres, listes, liens, images, blocs de code colorés...
```

Le temps de lecture est calculé automatiquement. Les blocs des pages projet peuvent aussi être utilisés.

### Tags

Pour que la liste des filtres de `/blog` reste courte, 2 à 4 tags par article, toujours écrits pareil :

- **le projet** quand l'article en parle, pour suivre une série : `DIR`, `Foxpile`, `HarmonixJS`, `Portfolio` ;
- **un ou deux domaines** génériques : `Rust`, `IA`, `Web`, `Java`, `DevOps`, `Jeu vidéo`...

Réutiliser un tag existant plutôt qu'en créer un proche (`IA` et pas `Intelligence artificielle`).
Sur `/blog`, les 6 tags les plus utilisés s'affichent en boutons, les autres dans un menu avec recherche.
Un filtre se partage par lien : `/blog?tag=DIR`.

### Graphiques

```md
::bar-chart
---
title: Titre du graphique
subtitle: Précision sur les données    # optionnel
unit: lignes                          # optionnel, affiché dans l'infobulle
categories: [A, B, C]
series:
  - name: Série 1
    values: [10, 20, 30]
source: D'où viennent les chiffres     # optionnel
---
::
```

Plusieurs séries : barres groupées, avec légende. `stacked: true` empile les séries,
`labels: true` affiche chaque valeur, `max: 5` fixe l'échelle (ex: une note sur 5).

### Vues

Les vues des articles sont comptées par le serveur Nitro intégré (`src/server/api/views/`) :

- `GET /api/views` → vues de tous les articles
- `GET /api/views/<slug>` → vues d'un article
- `POST /api/views/<slug>` → ajoute une vue (appelé par la page de l'article)

Une vue est comptée au plus une fois toutes les 6 h par navigateur, jamais pour les robots,
et uniquement pour un article publié. Les compteurs sont stockés en fichiers dans
`NUXT_VIEWS_DIR` (par défaut `./.data/views`, `/app/.data/views` dans l'image Docker).

---

## Publier

Commit + push sur `main` : le pipeline GitHub construit l'image Docker et redéploie le site.
