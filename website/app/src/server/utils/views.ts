import type { H3Event } from 'h3'
import { queryCollection } from '@nuxt/content/server'

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Robots / aperçus de liens : leurs passages ne comptent pas comme des vues */
const BOT_REGEX = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora|whatsapp|discord|telegram|curl|wget|python|axios|node-fetch|headless|lighthouse/i

/** Délai avant qu'un même navigateur puisse de nouveau compter une vue sur un article */
export const VIEW_COOLDOWN_SECONDS = 60 * 60 * 6

/** Un même navigateur compte comme un visiteur du site au plus une fois par jour */
export const VISIT_COOLDOWN_SECONDS = 60 * 60 * 24

/** Clé du compteur de visiteurs du site (sous-dossier "site/" : jamais confondu avec un slug) */
export const SITE_VISITORS_KEY = 'site:visitors'

const viewsStorage = () => useStorage<number>('views')

/**
 * Récupère et valide le slug d'un article depuis l'URL.
 * Seuls les articles publiés du blog sont acceptés : impossible de créer des clés arbitraires.
 */
export async function requireBlogSlug(event: H3Event): Promise<string> {
    const slug = getRouterParam(event, 'slug') ?? ''
    if (!SLUG_REGEX.test(slug)) {
        throw createError({ statusCode: 400, statusMessage: 'Slug invalide' })
    }

    const post = await queryCollection(event, 'blog').path(`/blog/${slug}`).select('path', 'draft').first()
    if (!post || (post.draft && !import.meta.dev)) {
        throw createError({ statusCode: 404, statusMessage: 'Article introuvable' })
    }
    return slug
}

export function isBot(event: H3Event) {
    const ua = getRequestHeader(event, 'user-agent') ?? ''
    return !ua || BOT_REGEX.test(ua)
}

export async function getViews(slug: string): Promise<number> {
    return Number(await viewsStorage().getItem(slug)) || 0
}

export async function getAllViews(): Promise<Record<string, number>> {
    const storage = viewsStorage()
    // Seuls les slugs d'articles : exclut les compteurs internes (site:visitors, ...)
    const keys = (await storage.getKeys()).filter(key => SLUG_REGEX.test(key))
    const entries = await Promise.all(
        keys.map(async key => [key, Number(await storage.getItem(key)) || 0] as const)
    )
    return Object.fromEntries(entries)
}

// File d'attente par clé : évite de perdre des vues lors de requêtes simultanées
const queues = new Map<string, Promise<number>>()

export function incrementViews(slug: string): Promise<number> {
    const previous = queues.get(slug) ?? Promise.resolve(0)
    const next = previous
        .catch(() => 0)
        .then(async () => {
            const views = (await getViews(slug)) + 1
            await viewsStorage().setItem(slug, views)
            return views
        })
    queues.set(slug, next)
    next.finally(() => {
        if (queues.get(slug) === next) queues.delete(slug)
    })
    return next
}
