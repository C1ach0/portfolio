import { defineCollection, defineContentConfig, z } from '@nuxt/content'

/**
 * Lien affiché sous l'en-tête d'un projet (bouton arrondi).
 */
const link = z.object({
    label: z.string(),
    url: z.string()
})

/**
 * Badge de technologie (SkillBadge). `icon` = nom d'icône skill-icons sans le préfixe
 * (ex: "typescript", "nuxtjs-light"). Liste : https://icones.js.org/collection/skill-icons
 */
const tech = z.object({
    icon: z.string().optional(),
    name: z.string()
})

export default defineContentConfig({
    collections: {
        /**
         * Projets : un fichier Markdown par projet dans content/projets/<slug>.md
         * L'URL du projet est /projets/<slug>.
         */
        projects: defineCollection({
            type: 'page',
            source: 'projets/*.md',
            schema: z.object({
                /** Nom court du projet (cartes, titre SEO) */
                name: z.string(),
                /** Titre affiché en haut de la page (par défaut : name) */
                headline: z.string().optional(),
                /** Petite ligne au-dessus du titre (ex: "Framework TypeScript pour Discord.js") */
                kicker: z.string().optional(),
                /** Texte d'introduction affiché sous le titre de la page */
                intro: z.string().optional(),
                /** Image affichée dans l'en-tête de la page */
                banner: z.string().optional(),
                /** Description courte : cartes projets + meta description */
                description: z.string(),
                /** Description OpenGraph (par défaut : première phrase de description) */
                ogDescription: z.string().optional(),
                /** Date de réalisation (YYYY-MM-DD) ou "dev" si en cours */
                date: z.string(),
                /** Date de dernière modification réelle de la page (YYYY-MM-DD), utilisée par le sitemap */
                updatedAt: z.string().optional(),
                /** Bot, Plugin, Web, ... */
                types: z.array(z.string()).default([]),
                /** Technologies affichées sur les cartes (5 max conseillé) */
                techs: z.array(z.string()).default([]),
                /** Badges détaillés de la page projet */
                stack: z.array(tech).default([]),
                /** Boutons de l'en-tête (GitHub, Documentation, ...) */
                links: z.array(link).default([]),
                /** Image de prévisualisation (cartes + page d'accueil) */
                previewImage: z.string().optional(),
                /** Provenance */
                devFrom: z.enum(['home', 'school', 'company']).default('home'),
                /** Nom de l'établissement */
                locationName: z.string().optional(),
                /** Complément du nom de l'établissement */
                sndName: z.string().optional(),
                /** Nombre d'heures passées sur le projet (approximatif) */
                workingHours: z.number().optional(),
                /** Mon rôle sur le projet (ex: "Développeur full-stack") */
                role: z.string().optional(),
                /** Taille de l'équipe (moi compris) */
                teamSize: z.number().optional(),
                /** Statut du projet */
                status: z.enum(['en-cours', 'termine', 'maintenu', 'archive']).optional(),
                /** Lien GitHub principal */
                github: z.string().optional(),
                /** Lien du site */
                website: z.string().optional(),
                /** Masque le projet du site (brouillon) */
                draft: z.boolean().default(false),
                /**
                 * Données structurées schema.org fusionnées avec les valeurs par défaut
                 * (@type, keywords, dateCreated, codeRepository, publisher, ...)
                 */
                schemaOrg: z.record(z.string(), z.any()).optional()
            })
        }),

        /**
         * Blog : un fichier Markdown par article dans content/blog/<slug>.md
         * L'URL de l'article est /blog/<slug>.
         */
        blog: defineCollection({
            type: 'page',
            source: 'blog/*.md',
            schema: z.object({
                /** Titre pour Google et les partages, si différent du titre affiché (60 caractères max conseillé) */
                seoTitle: z.string().optional(),
                /** Date de publication (YYYY-MM-DD) */
                date: z.string(),
                /** Date de dernière mise à jour (YYYY-MM-DD) */
                updatedAt: z.string().optional(),
                /** Mots-clés / catégories */
                tags: z.array(z.string()).default([]),
                /** Image de couverture */
                cover: z.string().optional(),
                /** Slug d'un projet lié (affiche un lien vers /projets/<slug>) */
                project: z.string().optional(),
                /** Masque l'article du site */
                draft: z.boolean().default(false),
                /** Temps de lecture en minutes (calculé automatiquement) */
                readingTime: z.number().optional()
            })
        })
    }
})
