import type { BlogCollectionItem } from '@nuxt/content'

export type BlogCard = Pick<BlogCollectionItem,
    'path' | 'title' | 'description' | 'date' | 'tags' | 'cover' | 'readingTime' | 'draft'
> & { slug: string }

const showDrafts = import.meta.dev

/**
 * Articles du blog publiés (content/blog/*.md), du plus récent au plus ancien.
 * @param limit nombre maximum d'articles
 */
export function useBlogPosts(limit?: number) {
    return useAsyncData(`blog-list-${limit ?? 'all'}`, async () => {
        const items = await queryCollection('blog')
            .select('path', 'title', 'description', 'date', 'tags', 'cover', 'readingTime', 'draft')
            .order('date', 'DESC')
            .all()

        const posts = items
            .filter(p => showDrafts || !p.draft)
            .map(p => ({ ...p, slug: p.path.split('/').pop() as string })) as BlogCard[]

        return limit ? posts.slice(0, limit) : posts
    }, {
        default: () => [] as BlogCard[]
    })
}

/**
 * Nombre de vues de tous les articles : { [slug]: vues }
 * Chargé uniquement côté client (les vues ne sont pas nécessaires au SEO).
 */
export function useBlogViews() {
    const views = ref<Record<string, number>>({})
    // Après le montage : pas de décalage d'hydratation entre le rendu serveur et le client
    onMounted(async () => {
        try {
            views.value = await $fetch<Record<string, number>>('/api/views')
        } catch {
            views.value = {}
        }
    })
    return { data: views }
}

/**
 * Formate un nombre de vues : 1234 -> "1,2 k"
 */
export function formatViews(views: number) {
    return new Intl.NumberFormat('fr-FR', { notation: 'compact', maximumFractionDigits: 1 }).format(views)
}

/**
 * Nombre de visiteurs du site (null tant que la visite n'a pas été enregistrée).
 * Rempli par le plugin visit.client.ts.
 */
export function useSiteVisitors() {
    return useState<number | null>('site-visitors', () => null)
}
