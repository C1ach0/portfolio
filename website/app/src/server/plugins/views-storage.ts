import fsDriver from 'unstorage/drivers/fs'

/**
 * Monte le stockage "views" (compteur de vues du blog) sur le disque.
 * Le dossier est configurable via la variable d'environnement NUXT_VIEWS_DIR
 * (par défaut ./.data/views, relatif au dossier de lancement du serveur).
 * En production, ce dossier doit être un volume persistant.
 */
export default defineNitroPlugin(() => {
    const { viewsDir } = useRuntimeConfig()
    useStorage().mount('views', fsDriver({ base: viewsDir }))
})
