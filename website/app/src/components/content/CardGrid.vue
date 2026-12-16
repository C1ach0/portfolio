<!--
  Grille de cartes (icône optionnelle + titre + texte).
    :::card-grid{cols="3"}
    ---
    items:
      - icon: i-lucide-box
        title: Titre
        description: Texte de la carte
    ---
    :::
  `compact` : cartes plus petites (sans fond), pratique pour lister des packages.
-->
<template>
    <div class="grid gap-4" :class="gridClass">
        <div v-for="item in items" :key="item.title" class="border border-default rounded-lg"
            :class="compact ? 'p-4' : 'p-5 bg-muted/20 space-y-3'">
            <UIcon v-if="item.icon" :name="item.icon" class="text-2xl text-rose-500" />
            <h3 :class="compact ? 'font-bold' : 'text-xl font-bold'">{{ item.title }}</h3>
            <p class="text-sm text-muted leading-6" :class="compact ? 'mt-2' : ''">{{ item.description }}</p>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
    items: { icon?: string, title: string, description: string }[]
    cols?: number | string
    compact?: boolean
}>(), {
    cols: 3,
    compact: false
})

const gridClass = computed(() => ({
    '1': 'grid-cols-1',
    '2': 'sm:grid-cols-2',
    '3': 'md:grid-cols-3',
    '4': 'grid-cols-2 md:grid-cols-4'
}[String(props.cols)] ?? 'md:grid-cols-3'))
</script>
