/**
 * GET /api/views
 * Nombre de vues de tous les articles du blog : { [slug]: vues }
 */
export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'cache-control', 'public, max-age=60')
    return await getAllViews()
})
