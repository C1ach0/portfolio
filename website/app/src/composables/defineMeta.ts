import type { UseSeoMetaInput } from "@unhead/vue";

export const SITE_URL = "https://maxence-bessi.com";
export const SITE_NAME = "Maxence Bessi";

/** Identifiant schema.org de l'auteur (défini dans le layout), référencé par les autres schémas */
export const PERSON_ID = `${SITE_URL}/#person`;

/**
 * Raccourcit un texte pour une meta description (Google coupe vers 155-160 caractères) :
 * garde les phrases entières qui tiennent, sinon coupe au dernier mot.
 */
export function seoDescription(text: string, max = 160): string {
    const clean = text.replace(/\s+/g, " ").trim();
    if (clean.length <= max) return clean;
    const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [];
    let out = "";
    for (const s of sentences) {
        if ((out + s).trim().length > max) break;
        out += s;
    }
    if (out.trim().length >= 80) return out.trim();
    return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

/**
 * Balises SEO d'une page : title, description, canonical, Open Graph, Twitter.
 * L'URL canonique est toujours celle du site en production, sans paramètres
 * (ex: /blog?tag=DIR a pour canonique /blog).
 */
export function defineMeta(options: {
    title: string,
    description: string,
    /** Chemin canonique (par défaut : chemin de la page courante) */
    url?: string,
    /** "article" pour un article du blog, "website" sinon */
    type?: "website" | "article",
    article?: {
        publishedTime: string,
        modifiedTime?: string,
        tags?: string[]
    },
    image?: {
        component: string,
        props?: Record<string, any>
    }
}) {
    const route = useRoute();
    const path = options.url ?? route.path;
    const canonical = path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "/" : path.replace(/\/$/, "")}`;

    if (options.image) {
        defineOgImageComponent(options.image.component, options.image.props);
    }

    const meta: UseSeoMetaInput = {
        title: options.title,
        description: options.description,
        ogTitle: options.title,
        ogDescription: options.description,
        ogUrl: canonical,
        ogType: options.type ?? "website",
        ogSiteName: SITE_NAME,
        ogLocale: "fr_FR",
        twitterTitle: options.title,
        twitterDescription: options.description,
        twitterCard: "summary_large_image"
    };

    if (options.type === "article" && options.article) {
        meta.articlePublishedTime = options.article.publishedTime;
        meta.articleModifiedTime = options.article.modifiedTime ?? options.article.publishedTime;
        meta.articleAuthor = [SITE_URL];
        meta.articleTag = options.article.tags;
    }

    useSeoMeta(meta);
    useHead({
        link: [{ rel: "canonical", href: canonical }]
    });
}
