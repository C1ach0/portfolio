<template>
    <NuxtLink :to="post.path"
        class="rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100/70 to-gray-200/60 dark:from-gray-800/70 dark:to-gray-900/60 border border-gray-100 dark:border-gray-700 hover:border-rose-500/50 shadow-md hover:shadow-rose-500/10 transition-all duration-300 group relative flex flex-col">
        <div v-if="post.cover" class="overflow-hidden h-48">
            <img :src="post.cover" :alt="post.title"
                class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div class="p-5 relative z-20 flex flex-col flex-1">
            <div
                class="absolute inset-0 pointer-events-none bg-gradient-to-r from-purple-600/10 to-rose-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            </div>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 mb-2">
                <ConvertDate :date="post.date" convert="date" />
                <span v-if="post.readingTime" class="inline-flex items-center gap-1">
                    <UIcon name="i-lucide-clock" /> {{ post.readingTime }} min
                </span>
                <span v-if="views !== undefined" class="inline-flex items-center gap-1">
                    <UIcon name="i-lucide-eye" /> {{ formatViews(views) }}
                </span>
                <UBadge v-if="post.draft" color="warning" variant="soft" size="sm">Brouillon</UBadge>
            </div>
            <h3 class="text-xl font-bold group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                {{ post.title }}
            </h3>
            <p class="text-gray-800 dark:text-gray-300 text-sm mt-2 flex-1">
                {{ post.description }}
            </p>
            <div v-if="post.tags?.length" class="flex flex-wrap gap-2 mt-3">
                <span v-for="tag in post.tags" :key="tag"
                    class="bg-rose-500/20 text-rose-500 dark:text-rose-300 px-3 py-1 rounded-full text-xs font-medium">
                    {{ tag }}
                </span>
            </div>
            <span class="mt-4 text-sm font-medium text-rose-500 dark:text-rose-300">Lire l'article &rarr;</span>
        </div>
    </NuxtLink>
</template>

<script setup lang="ts">
import type { BlogCard } from '~/composables/useBlog';

defineProps<{
    post: BlogCard
    views?: number
}>()
</script>
