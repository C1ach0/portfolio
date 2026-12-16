/**
 * GET /api/views/:slug
 * Nombre de vues d'un article du blog.
 */
export default defineEventHandler(async (event) => {
    const slug = await requireBlogSlug(event)
    return { slug, views: await getViews(slug) }
})
