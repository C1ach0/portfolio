<template>
    <NuxtLayout>
        <template v-if="project">
            <ProjectInfo :project />
            <article class="min-h-screen relative overflow-x-hidden max-w-6xl mx-auto px-2">
                <header class="max-w-3xl mx-auto text-center space-y-5">
                    <p v-if="project.kicker" class="text-sm uppercase tracking-wide text-rose-500 font-semibold">
                        {{ project.kicker }}
                    </p>
                    <h1 class="text-4xl font-bold">{{ project.headline || project.name }}</h1>
                    <p v-for="(paragraph, n) in introParagraphs" :key="n">{{ paragraph }}</p>
                    <img v-if="project.banner" :src="project.banner" :alt="`Présentation du projet ${project.name}`">
                    <div v-if="project.links.length" class="flex items-center justify-center gap-4 lg:gap-10 flex-wrap">
                        <UButton v-for="link in project.links" :key="link.url" :href="link.url" target="_blank"
                            class="rounded-full">
                            {{ link.label }}
                        </UButton>
                    </div>
                    <SkillBadge v-if="project.stack.length" :tech-uses="project.stack" />
                </header>
                <ContentRenderer :value="project" />
                <section v-if="relatedPosts.length" class="pb-20 max-w-3xl mx-auto">
                    <h2 class="text-2xl font-bold mb-4 text-center">Articles liés</h2>
                    <div class="grid gap-3">
                        <NuxtLink v-for="post in relatedPosts" :key="post.path" :to="post.path"
                            class="border border-default rounded-lg px-4 py-3 flex items-center justify-between gap-4 hover:border-rose-500 transition-colors">
                            <span>{{ post.title }}</span>
                            <UIcon name="i-lucide-arrow-right" class="text-muted shrink-0" />
                        </NuxtLink>
                    </div>
                </section>
            </article>
        </template>
    </NuxtLayout>
</template>

<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.slug);
const SITE_URL = "https://maxence-bessi.com";

const { data: project } = await useAsyncData(`project-${slug}`, () =>
    queryCollection('projects').path(`/projets/${slug}`).first()
);

if (!project.value || (project.value.draft && !import.meta.dev)) {
    throw createError({ statusCode: 404, statusMessage: "Projet introuvable", fatal: true });
}

const { data: relatedPosts } = await useAsyncData(`project-${slug}-posts`, async () => {
    const posts = await queryCollection('blog')
        .where('project', '=', slug)
        .select('path', 'title', 'draft')
        .order('date', 'DESC')
        .all();
    return posts.filter(p => import.meta.dev || !p.draft);
}, { default: () => [] });

const current = project.value;

// Une ligne vide dans `intro` (YAML) = un nouveau paragraphe
const introParagraphs = computed(() =>
    (project.value?.intro ?? "").split("\n").map(p => p.trim()).filter(Boolean)
);

// Titre : "Foxpile : Logistique de régiment pour Foxhole | Maxence Bessi"
// Le titre de page n'est repris que s'il apporte autre chose que le nom ("Mon Portfolio" n'ajoute rien à "Portfolio")
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const subtitle = current.kicker
    || (current.headline && !norm(current.headline).includes(norm(current.name)) ? current.headline : null);
const seoTitle = subtitle ? `${current.name} : ${subtitle} | Maxence Bessi` : `${current.name} | Projet de Maxence Bessi`;

defineMeta({
    title: seoTitle,
    description: seoDescription(current.ogDescription || current.description),
    image: {
        component: `BlogPost`,
        props: {
            headline: `Projet`,
            title: current.name,
            description: current.ogDescription || current.description,
            tags: current.types,
            cta: `Voir le projet`
        }
    }
});

// Données structurées : valeurs par défaut + champ `schemaOrg` du fichier Markdown
const { type: schemaType, ...schemaExtra } = (current.schemaOrg ?? {}) as Record<string, unknown>;
defineSchema([
    {
        "@context": "https://schema.org",
        "@type": schemaType || "CreativeWork",
        "name": `Maxence Bessi - ${current.name}`,
        "description": current.description,
        "url": `${SITE_URL}${current.path}`,
        ...(current.github ? { "codeRepository": current.github } : {}),
        "isPartOf": {
            "@type": "WebSite",
            "name": "Maxence Bessi - Développeur Full Stack",
            "url": SITE_URL
        },
        "author": {
            "@type": "Person",
            "name": "Bessi Maxence"
        },
        ...schemaExtra
    }
]);
</script>
