import type { ProjectsCollectionItem } from '@nuxt/content'

/**
 * Données d'un projet utilisées par les listes (sans le contenu Markdown).
 */
export type ProjectCard = Pick<ProjectsCollectionItem,
    'path' | 'name' | 'description' | 'date' | 'types' | 'techs' | 'previewImage' | 'devFrom' | 'draft'
> & { slug: string }

const showDrafts = import.meta.dev

/**
 * Trie les projets : "dev" (en cours) d'abord, puis du plus récent au plus ancien.
 */
function sortProjects<T extends { date: string }>(projects: T[]): T[] {
    return projects.slice().sort((a, b) => {
        if (a.date === 'dev' && b.date !== 'dev') return -1
        if (b.date === 'dev' && a.date !== 'dev') return 1
        const dateA = a.date === 'dev' ? Date.now() : new Date(a.date).getTime()
        const dateB = b.date === 'dev' ? Date.now() : new Date(b.date).getTime()
        return dateB - dateA
    })
}

/**
 * Liste des projets publiés (content/projets/*.md), triés par date.
 */
export function useProjects() {
    return useAsyncData('projects-list', async () => {
        const items = await queryCollection('projects')
            .select('path', 'name', 'description', 'date', 'types', 'techs', 'previewImage', 'devFrom', 'draft')
            .all()

        return sortProjects(
            items
                .filter(p => showDrafts || !p.draft)
                .map(p => ({ ...p, slug: p.path.split('/').pop() as string }))
        ) as ProjectCard[]
    }, {
        default: () => [] as ProjectCard[]
    })
}

/**
 * Libellé de provenance d'un projet.
 */
export function projectFrom(devFrom: string | undefined) {
    return {
        home: 'Personnel',
        school: 'Scolaire',
        company: 'Professionnel'
    }[devFrom || 'home']
}
