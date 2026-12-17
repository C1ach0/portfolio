<template>
    <NuxtLayout>
        <!-- Barre de progression de lecture -->
        <div class="fixed top-0 left-0 z-[60] h-1 bg-rose-500 transition-[width] duration-100" :style="{ width: `${progress}%` }" aria-hidden="true" />

        <article v-if="post" class="min-h-screen relative overflow-x-clip px-4 pt-32 pb-20">
            <header class="max-w-3xl mx-auto text-center space-y-5">
                <NuxtLink to="/blog"
                    class="inline-flex items-center gap-1 text-sm text-rose-500 dark:text-rose-400 hover:underline">
                    <UIcon name="i-lucide-arrow-left" /> Tous les articles
                </NuxtLink>
                <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-muted">
                    <span class="inline-flex items-center gap-1">
                        <UIcon name="i-lucide-calendar" />
                        <ConvertDate :date="post.date" convert="date" />
                    </span>
                    <span v-if="post.updatedAt" class="inline-flex items-center gap-1">
                        <UIcon name="i-lucide-refresh-cw" />
                        Mis à jour le <ConvertDate :date="post.updatedAt" convert="date" />
                    </span>
                    <span v-if="post.readingTime" class="inline-flex items-center gap-1">
                        <UIcon name="i-lucide-clock" /> {{ post.readingTime }} min de lecture
                    </span>
                    <span class="inline-flex items-center gap-1" :class="views === null ? 'opacity-0' : ''">
                        <UIcon name="i-lucide-eye" /> {{ formatViews(views ?? 0) }} vue{{ (views ?? 0) > 1 ? 's' : '' }}
                    </span>
                </div>
                <h1 class="text-4xl md:text-5xl font-bold">{{ post.title }}</h1>
                <p v-if="post.description" class="text-lg text-gray-800 dark:text-gray-300 leading-relaxed">
                    {{ post.description }}
                </p>
                <div v-if="post.tags.length" class="flex flex-wrap justify-center gap-2">
                    <NuxtLink v-for="tag in post.tags" :key="tag" :to="{ path: '/blog', query: { tag } }"
                        class="bg-rose-500/20 text-rose-500 dark:text-rose-300 hover:bg-rose-500/30 px-3 py-1 rounded-full text-xs font-medium transition-colors">
                        {{ tag }}
                    </NuxtLink>
                </div>
                <UBadge v-if="post.draft" color="warning" variant="soft">Brouillon (visible uniquement en dev)</UBadge>
            </header>

            <img v-if="post.cover" :src="post.cover" :alt="post.title"
                class="max-w-4xl w-full mx-auto mt-10 rounded-2xl object-cover max-h-[28rem]" />

            <div class="mx-auto mt-12 max-w-3xl xl:max-w-6xl xl:grid xl:grid-cols-[minmax(0,48rem)_14rem] xl:justify-center xl:gap-16">
                <div ref="body" class="min-w-0">
                    <!-- Sommaire replié sur mobile et tablette -->
                    <details v-if="toc.length > 1" class="xl:hidden mb-10 rounded-lg border border-default px-5 py-3">
                        <summary class="cursor-pointer font-semibold">Sommaire</summary>
                        <nav class="mt-3">
                            <ul class="space-y-2 text-sm">
                                <li v-for="link in toc" :key="link.id">
                                    <a :href="`#${link.id}`" class="text-muted hover:text-rose-500">{{ link.text }}</a>
                                </li>
                            </ul>
                        </nav>
                    </details>

                    <ContentRenderer :value="post" class="blog-prose prose prose-lg dark:prose-invert max-w-none" />
                </div>

                <!-- Sommaire fixe sur grand écran, section courante en surbrillance -->
                <aside v-if="toc.length > 1" class="hidden xl:block">
                    <nav class="sticky top-28 space-y-4">
                        <p class="text-xs font-semibold uppercase tracking-wider text-muted">Sommaire</p>
                        <ul class="space-y-2 border-l border-default text-sm">
                            <li v-for="link in toc" :key="link.id">
                                <a :href="`#${link.id}`" class="-ml-px block border-l-2 pl-3 transition-colors"
                                    :class="activeId === link.id
                                        ? 'border-rose-500 text-rose-500 dark:text-rose-400'
                                        : 'border-transparent text-muted hover:text-gray-900 dark:hover:text-white'">
                                    {{ link.text }}
                                </a>
                            </li>
                        </ul>
                        <div class="flex gap-2 pt-2">
                            <UButton size="sm" color="neutral" variant="soft" :icon="copied ? 'i-lucide-check' : 'i-lucide-link'"
                                :aria-label="copied ? 'Lien copié' : 'Copier le lien'" @click="copyLink" />
                            <UButton size="sm" color="neutral" variant="soft" icon="mdi-linkedin" :to="linkedinShare"
                                target="_blank" aria-label="Partager sur LinkedIn" />
                        </div>
                    </nav>
                </aside>
            </div>

            <footer class="max-w-3xl mx-auto mt-16 space-y-8">
                <!-- Auteur -->
                <div class="flex flex-col sm:flex-row items-center sm:items-start gap-5 rounded-2xl border border-default p-6">
                    <img src="~/assets/data/images/face.jpg" alt="Maxence Bessi"
                        class="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-rose-500/40" />
                    <div class="space-y-2 text-center sm:text-left">
                        <p class="font-semibold">Maxence Bessi</p>
                        <p class="text-sm text-muted">
                            Développeur full-stack. J'écris ici sur les projets que je construis, les choix techniques
                            que je fais et ce que j'en retiens.
                        </p>
                        <div class="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                            <UButton size="sm" variant="soft" to="/a-propos">À propos</UButton>
                            <UButton size="sm" variant="soft" to="/contact">Me contacter</UButton>
                            <UButton size="sm" color="neutral" variant="ghost" :icon="copied ? 'i-lucide-check' : 'i-lucide-link'"
                                @click="copyLink">
                                {{ copied ? 'Lien copié' : 'Copier le lien' }}
                            </UButton>
                            <UButton size="sm" color="neutral" variant="ghost" icon="mdi-linkedin" :to="linkedinShare" target="_blank">
                                Partager
                            </UButton>
                        </div>
                    </div>
                </div>

                <NuxtLink v-if="post.project" :to="`/projets/${post.project}`"
                    class="border border-default rounded-lg px-5 py-4 flex items-center justify-between gap-4 hover:border-rose-500 transition-colors">
                    <span>
                        <span class="block text-sm text-muted">Projet associé</span>
                        <span class="font-semibold">Voir la page du projet</span>
                    </span>
                    <UIcon name="i-lucide-arrow-right" class="text-rose-500 shrink-0" />
                </NuxtLink>

                <USeparator />

                <nav class="grid sm:grid-cols-2 gap-4">
                    <NuxtLink v-if="surround?.[0]" :to="surround[0].path"
                        class="border border-default rounded-lg px-5 py-4 hover:border-rose-500 transition-colors">
                        <span class="block text-sm text-muted">&larr; Article précédent</span>
                        <span class="font-semibold">{{ surround[0].title }}</span>
                    </NuxtLink>
                    <span v-else />
                    <NuxtLink v-if="surround?.[1]" :to="surround[1].path"
                        class="border border-default rounded-lg px-5 py-4 text-right hover:border-rose-500 transition-colors">
                        <span class="block text-sm text-muted">Article suivant &rarr;</span>
                        <span class="font-semibold">{{ surround[1].title }}</span>
                    </NuxtLink>
                </nav>
            </footer>
        </article>
    </NuxtLayout>
</template>

<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.slug);
const path = `/blog/${slug}`;
const SITE_URL = "https://maxence-bessi.com";

const { data: post } = await useAsyncData(`blog-${slug}`, () =>
    queryCollection('blog').path(path).first()
);

if (!post.value || (post.value.draft && !import.meta.dev)) {
    throw createError({ statusCode: 404, statusMessage: "Article introuvable", fatal: true });
}

// [précédent (plus ancien), suivant (plus récent)]
const { data: surround } = await useAsyncData(`blog-${slug}-surround`, async () => {
    const [newer, older] = await queryCollectionItemSurroundings('blog', path, { fields: ['title', 'draft'] })
        .order('date', 'DESC');
    const visible = (item: typeof newer) => item && (import.meta.dev || !item.draft) ? item : null;
    return [visible(older), visible(newer)];
});

const current = post.value;

const pageUrl = `${SITE_URL}${current.path}`;
const modified = current.updatedAt || current.date;
// Image de l'article : sa couverture, sinon l'image Open Graph générée pour la page
const imageUrl = current.cover
    ? (current.cover.startsWith("http") ? current.cover : `${SITE_URL}${current.cover}`)
    : `${SITE_URL}/__og-image__/image${current.path}/og.png`;

defineMeta({
    // Google coupe les titres vers 60 caractères : le nom du site n'est ajouté que s'il tient
    title: ((t) => t.length <= 48 ? `${t} | Maxence Bessi` : t)(current.seoTitle || current.title),
    description: seoDescription(current.description),
    type: "article",
    article: {
        publishedTime: current.date,
        modifiedTime: modified,
        tags: current.tags
    },
    image: {
        component: "BlogPost",
        props: {
            headline: "Blog",
            title: current.title,
            description: current.description,
            tags: current.tags,
            date: current.date,
            readingTime: current.readingTime
        }
    }
});

defineSchema([
    {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl },
        "headline": current.title,
        "description": current.description,
        "url": pageUrl,
        "image": imageUrl,
        "datePublished": current.date,
        "dateModified": modified,
        "keywords": current.tags,
        ...(current.readingTime ? { "timeRequired": `PT${current.readingTime}M` } : {}),
        "inLanguage": "fr",
        "author": { "@type": "Person", "@id": PERSON_ID, "name": "Maxence Bessi", "url": SITE_URL },
        "publisher": { "@type": "Person", "@id": PERSON_ID, "name": "Maxence Bessi", "url": SITE_URL },
        "isPartOf": {
            "@type": "Blog",
            "@id": `${SITE_URL}/blog#blog`,
            "name": "Blog - Maxence Bessi",
            "url": `${SITE_URL}/blog`
        }
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Accueil", "item": `${SITE_URL}/` },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_URL}/blog` },
            { "@type": "ListItem", "position": 3, "name": current.title, "item": pageUrl }
        ]
    }
]);

// Sommaire : titres de niveau 2 et 3 générés par Nuxt Content
type TocLink = { id: string, text: string, children?: TocLink[] }
const toc = computed(() => ((current.body as { toc?: { links?: TocLink[] } })?.toc?.links ?? [])
    .map(({ id, text }) => ({ id, text })));

const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;

const copied = ref(false);
async function copyLink() {
    await navigator.clipboard.writeText(pageUrl);
    copied.value = true;
    setTimeout(() => copied.value = false, 2000);
}

// Progression de lecture et section courante
const body = useTemplateRef<HTMLElement>("body");
const progress = ref(0);
const activeId = ref<string | null>(null);

function onScroll() {
    const el = body.value;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    progress.value = Math.min(100, Math.max(0, total > 0 ? (-rect.top / total) * 100 : 100));

    // Dernier titre passé sous la barre de navigation
    let current: string | null = toc.value[0]?.id ?? null;
    for (const link of toc.value) {
        const heading = document.getElementById(link.id);
        if (heading && heading.getBoundingClientRect().top < 140) current = link.id;
    }
    activeId.value = current;
}

onMounted(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

// Vues : comptées côté client uniquement (pas pendant le rendu serveur ni par les robots)
const views = ref<number | null>(null);
onMounted(async () => {
    try {
        const res = await $fetch<{ views: number }>(`/api/views/${slug}`, { method: "POST" });
        views.value = res.views;
    } catch {
        views.value = null;
    }
});
</script>
