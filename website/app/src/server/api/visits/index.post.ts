/**
 * POST /api/visits
 * Enregistre une visite du site et renvoie le total de visiteurs.
 * Un même navigateur n'est compté qu'une fois par jour (cookie), jamais les robots.
 */
export default defineEventHandler(async (event) => {
    const cookieName = 'sv'

    if (isBot(event) || getCookie(event, cookieName)) {
        return { visitors: await getViews(SITE_VISITORS_KEY), counted: false }
    }

    const visitors = await incrementViews(SITE_VISITORS_KEY)
    setCookie(event, cookieName, '1', {
        path: '/api/visits',
        maxAge: VISIT_COOLDOWN_SECONDS,
        httpOnly: true,
        sameSite: 'lax',
        secure: !import.meta.dev
    })
    return { visitors, counted: true }
})
