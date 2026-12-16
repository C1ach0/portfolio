import { queryCollection } from '@nuxt/content/server'

const SITE_URL = 'https://maxence-bessi.com'

type SitemapEntry = { path: string, priority: string, changefreq: string, lastmod?: string }

/**
 * GET /sitemap.xml
 * Généré automatiquement à partir des pages statiques, des projets et des articles du blog.
 */
export default defineEventHandler(async (event) => {
    const [projects, posts] = await Promise.all([
        queryCollection(event, 'projects').select('path', 'date', 'draft').all(),
        queryCollection(event, 'blog').select('path', 'date', 'updatedAt', 'draft').all()
    ])

    const entries: SitemapEntry[] = [
        { path: '/', priority: '1.0', changefreq: 'weekly' },
        { path: '/projets', priority: '0.9', changefreq: 'weekly' },
        ...projects.filter(p => !p.draft).map(p => ({
            path: p.path,
            priority: '0.8',
            changefreq: 'monthly',
            lastmod: /^\d{4}-\d{2}-\d{2}$/.test(p.date) ? p.date : undefined
        })),
        { path: '/blog', priority: '0.8', changefreq: 'weekly' },
        ...posts.filter(p => !p.draft).map(p => ({
            path: p.path,
            priority: '0.7',
            changefreq: 'monthly',
            lastmod: p.updatedAt || p.date
        })),
        { path: '/a-propos', priority: '0.7', changefreq: 'monthly' },
        { path: '/contact', priority: '0.7', changefreq: 'yearly' },
        { path: '/coffees', priority: '0.3', changefreq: 'yearly' }
    ]

    const urls = entries.map(e => [
        '  <url>',
        `    <loc>${SITE_URL}${e.path === '/' ? '/' : e.path}</loc>`,
        e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : '',
        `    <changefreq>${e.changefreq}</changefreq>`,
        `    <priority>${e.priority}</priority>`,
        '  </url>'
    ].filter(Boolean).join('\n')).join('\n')

    setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
    setResponseHeader(event, 'cache-control', 'public, max-age=3600')
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
