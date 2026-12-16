/**
 * POST /api/views/:slug
 * Enregistre une vue sur un article du blog et renvoie le total.
 * Une vue n'est comptée qu'une fois toutes les 6 heures par navigateur (cookie),
 * et jamais pour les robots.
 */
export default defineEventHandler(async (event) => {
    const slug = await requireBlogSlug(event)
    const cookieName = `bv_${slug}`

    if (isBot(event) || getCookie(event, cookieName)) {
        return { slug, views: await getViews(slug), counted: false }
    }

    const views = await incrementViews(slug)
    setCookie(event, cookieName, '1', {
        path: '/api/views',
        maxAge: VIEW_COOLDOWN_SECONDS,
        httpOnly: true,
        sameSite: 'lax',
        secure: !import.meta.dev
    })
    return { slug, views, counted: true }
})
