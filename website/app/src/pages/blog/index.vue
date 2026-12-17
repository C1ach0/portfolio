<template>
    <NuxtLayout>
        <section id="blog-hero"
            class="min-h-[60vh] flex flex-col items-center pt-32 pb-12 justify-center relative overflow-hidden">
            <div class="container mx-auto px-6 relative z-10 max-w-4xl text-center space-y-6">
                <h1 class="text-4xl md:text-6xl font-bold text-rose-500 dark:text-rose-400 opacity-0">
                    Blog
                </h1>
                <p class="text-lg text-gray-800 dark:text-gray-300 leading-relaxed opacity-0">
                    Retours d'expérience, notes techniques et réflexions sur les projets que je développe :
                    ce que j'ai appris, les choix que j'ai faits et les problèmes que j'ai rencontrés.
                </p>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
                    <CardAbout class="blog-stat">
                        <div class="text-2xl font-bold text-rose-500 dark:text-rose-400">{{ posts.length }}</div>
                        <div class="text-sm text-gray-500 dark:text-gray-400">Articles</div>
                    </CardAbout>
                    <CardAbout class="blog-stat">
                        <div class="text-2xl font-bold text-rose-500 dark:text-rose-400">{{ totalReadingTime }} min</div>
                        <div class="text-sm text-gray-500 dark:text-gray-400">De lecture</div>
                    </CardAbout>
                    <CardAbout class="blog-stat">
                        <div class="text-2xl font-bold text-rose-500 dark:text-rose-400">{{ formatViews(totalViews) }}</div>
                        <div class="text-sm text-gray-500 dark:text-gray-400">Lectures</div>
                    </CardAbout>
                    <CardAbout class="blog-stat">
                        <div class="text-2xl font-bold text-rose-500 dark:text-rose-400">
                            {{ mounted && visitors !== null ? formatViews(visitors) : '-' }}
                        </div>
                        <div class="text-sm text-gray-500 dark:text-gray-400">Visiteurs du site</div>
                    </CardAbout>
                </div>
            </div>
            <div class="absolute inset-0 opacity-20 pointer-events-none">
                <div class="absolute top-[20%] left-[15%] w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
                <div class="absolute bottom-[10%] right-1/4 w-64 h-64 bg-rose-500 rounded-full blur-3xl"></div>
            </div>
        </section>

        <section class="pb-20 px-6 max-w-screen-2xl mx-auto">
            <!-- Filtres : les tags principaux en boutons, les autres dans un menu avec recherche -->
            <div v-if="tags.length" class="flex flex-wrap items-center justify-center gap-2 mb-10">
                <UButton :variant="activeTag ? 'soft' : 'solid'" size="sm" class="rounded-full" @click="activeTag = null">
                    Tous
                </UButton>
                <UButton v-for="tag in mainTags" :key="tag.name" :variant="activeTag === tag.name ? 'solid' : 'soft'" size="sm"
                    class="rounded-full" @click="activeTag = activeTag === tag.name ? null : tag.name">
                    {{ tag.name }}
                    <span class="opacity-60 tabular-nums">{{ tag.count }}</span>
                </UButton>
                <USelectMenu v-if="otherTags.length" v-model="otherTag" :items="otherTags" size="sm"
                    :placeholder="`+ ${otherTags.length} autres`" :search-input="{ placeholder: 'Chercher un tag' }"
                    class="w-40" :ui="{ base: 'rounded-full' }" />
            </div>

            <div v-if="filteredPosts.length" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <BlogCard v-for="post in filteredPosts" :key="post.path" :post="post"
                    :views="views[post.slug] ?? 0" />
            </div>
            <p v-else class="text-center text-muted py-20">
                Aucun article pour le moment, revenez bientôt !
            </p>
        </section>
    </NuxtLayout>
</template>

<script setup lang="ts">
import gsap from 'gsap'

const { data: posts } = await useBlogPosts();
const { data: views } = useBlogViews();
const visitors = useSiteVisitors();
// Rendu identique côté serveur et client, puis le compteur s'affiche une fois la page montée
const mounted = ref(false);
onMounted(() => { mounted.value = true; });

defineMeta({
    title: "Maxence Bessi - Blog",
    description: "Articles techniques et retours d'expérience de Maxence Bessi, développeur full-stack : projets, choix techniques et apprentissages.",
    image: {
        component: "Base",
        props: {
            headline: "Blog",
            title: "Maxence Bessi",
            description: "Retours d'expérience, notes techniques et réflexions sur mes projets."
        }
    }
});

defineSchema([
    {
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        "name": "Blog - Maxence Bessi",
        "description": "Articles techniques et retours d'expérience de Maxence Bessi, développeur full-stack.",
        "url": `${SITE_URL}/blog`,
        "inLanguage": "fr",
        "author": { "@type": "Person", "@id": PERSON_ID, "name": "Maxence Bessi", "url": SITE_URL },
        "publisher": { "@type": "Person", "@id": PERSON_ID, "name": "Maxence Bessi", "url": SITE_URL },
        "blogPost": posts.value.map(post => ({
            "@type": "BlogPosting",
            "@id": `${SITE_URL}${post.path}#article`,
            "headline": post.title,
            "description": post.description,
            "datePublished": post.date,
            "keywords": post.tags,
            "url": `${SITE_URL}${post.path}`,
            "author": { "@id": PERSON_ID }
        }))
    }
]);

/** Nombre de tags affichés directement en boutons ; les suivants vont dans le menu */
const MAIN_TAGS = 6;

const route = useRoute();
const router = useRouter();

// Le tag actif est dans l'URL (/blog?tag=DIR) : un filtre se partage par lien
const activeTag = computed<string | null>({
    // Un tag inconnu dans l'URL est ignoré plutôt que d'afficher une liste vide
    get: () => typeof route.query.tag === "string" && tags.value.some(t => t.name === route.query.tag)
        ? route.query.tag : null,
    set: (tag) => router.replace({ query: tag ? { tag } : {} })
});

/** Tags triés par nombre d'articles, puis par ordre alphabétique */
const tags = computed(() => {
    const counts = new Map<string, number>();
    posts.value.flatMap(p => p.tags ?? []).forEach(tag => counts.set(tag, (counts.get(tag) ?? 0) + 1));
    return [...counts].map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"));
});

const mainTags = computed(() => {
    const main = tags.value.slice(0, MAIN_TAGS);
    // Un tag choisi dans le menu (ou via l'URL) reste visible parmi les boutons
    const active = tags.value.find(t => t.name === activeTag.value);
    return active && !main.includes(active) ? [...main, active] : main;
});

const otherTags = computed(() => tags.value.slice(MAIN_TAGS).map(t => t.name));

const otherTag = computed<string | undefined>({
    get: () => activeTag.value && otherTags.value.includes(activeTag.value) ? activeTag.value : undefined,
    set: (tag) => { activeTag.value = tag ?? null; }
});

const filteredPosts = computed(() =>
    activeTag.value ? posts.value.filter(p => p.tags?.includes(activeTag.value!)) : posts.value
);

const totalReadingTime = computed(() => posts.value.reduce((sum, p) => sum + (p.readingTime ?? 0), 0));

const totalViews = computed(() =>
    posts.value.reduce((sum, p) => sum + (views.value[p.slug] ?? 0), 0)
);

onMounted(() => {
    gsap.timeline()
        .fromTo("#blog-hero h1", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
        .fromTo("#blog-hero p", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4")
        .fromTo(".blog-stat", { opacity: 0, y: 40, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15, ease: "back.out(1.7)" }, "-=0.3");
});
</script>
