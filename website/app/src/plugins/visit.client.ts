/**
 * Compte une visite du site au premier chargement (côté navigateur uniquement,
 * donc jamais pendant le rendu serveur). Le total est partagé via useSiteVisitors().
 */
export default defineNuxtPlugin((nuxtApp) => {
    const visitors = useSiteVisitors()
    nuxtApp.hook('app:mounted', async () => {
        try {
            const res = await $fetch<{ visitors: number }>('/api/visits', { method: 'POST' })
            visitors.value = res.visitors
        } catch {
            // compteur indisponible : on n'affiche rien
        }
    })
})
