/**
 * GET /api/visits
 * Nombre de visiteurs du site (un navigateur compte au plus une fois par jour).
 */
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'cache-control', 'public, max-age=60')
    return { visitors: await getViews(SITE_VISITORS_KEY) }
})
