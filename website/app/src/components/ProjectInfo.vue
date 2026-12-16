<template>
    <div class="flex flex-col items-center justify-center gap-2 py-20 text-muted text-sm">
        <div class="flex items-center justify-center gap-4">
            <span>{{ project.name }}</span>
            <span>-</span>
            <span v-if="project.date === 'dev'">En développement</span>
            <ConvertDate v-else :date="project.date" convert="date" />
        </div>
        <span v-if="project.locationName">{{ project.locationName }}<span v-if="project.sndName"> - {{ project.sndName }}</span></span>
        <div v-if="details.length" class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span v-for="detail in details" :key="detail.icon" class="inline-flex items-center gap-1">
                <UIcon :name="detail.icon" class="shrink-0" />
                {{ detail.label }}
            </span>
        </div>
        <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="tag in project.types" :key="tag"
                class="bg-rose-400/20 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300 px-3 py-1 rounded-full text-xs font-medium">
                {{ tag }}
            </span>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content';

const props = defineProps<{
    project: ProjectsCollectionItem
}>()

const STATUS_LABELS: Record<string, string> = {
    'en-cours': 'En cours',
    'termine': 'Terminé',
    'maintenu': 'Maintenu',
    'archive': 'Archivé'
}

/**
 * Informations complémentaires affichées seulement si elles sont renseignées dans le Markdown.
 */
const details = computed(() => {
    const p = props.project
    const list: { icon: string, label: string }[] = []
    if (p.role) list.push({ icon: 'i-lucide-user', label: p.role })
    if (p.teamSize) list.push({ icon: 'i-lucide-users', label: p.teamSize > 1 ? `Équipe de ${p.teamSize}` : 'Projet solo' })
    if (p.workingHours) list.push({ icon: 'i-lucide-clock', label: `${p.workingHours} heures sur le projet` })
    if (p.status) list.push({ icon: 'i-lucide-activity', label: STATUS_LABELS[p.status] ?? p.status })
    return list
})
</script>
