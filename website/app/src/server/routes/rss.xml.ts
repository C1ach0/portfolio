import { queryCollection } from '@nuxt/content/server'

const SITE_URL = 'https://maxence-bessi.com'

const escapeXml = (value: string) => value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

/** "2026-12-16" -> date RFC 822 attendue par RSS */
const rfc822 = (date: string) => new Date(`${date}T00:00:00Z`).toUTCString()

/**
 * GET /rss.xml
 * Flux RSS des articles publiés du blog, du plus récent au plus ancien.
 */
export default defineEventHandler(async (event) => {
    const posts = (await queryCollection(event, 'blog')
        .select('path', 'title', 'description', 'date', 'updatedAt', 'tags', 'draft')
        .order('date', 'DESC')
        .all())
        .filter(p => !p.draft)

    const items = posts.map(p => [
        '    <item>',
        `      <title>${escapeXml(p.title)}</title>`,
        `      <link>${SITE_URL}${p.path}</link>`,
        `      <guid isPermaLink="true">${SITE_URL}${p.path}</guid>`,
        `      <description>${escapeXml(p.description ?? '')}</description>`,
        `      <pubDate>${rfc822(p.date)}</pubDate>`,
        ...(p.tags ?? []).map(tag => `      <category>${escapeXml(tag)}</category>`),
        '    </item>'
    ].join('\n')).join('\n')

    const lastBuild = posts[0] ? rfc822(posts[0].updatedAt || posts[0].date) : new Date().toUTCString()

    setResponseHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
    setResponseHeader(event, 'cache-control', 'public, max-age=3600')
    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog - Maxence Bessi</title>
    <link>${SITE_URL}/blog</link>
    <description>Articles techniques et retours d'expérience de Maxence Bessi, développeur full-stack.</description>
    <language>fr</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
})
