<template>
    <figure class="bar-chart not-prose my-10 rounded-2xl border border-default bg-white dark:bg-neutral-950 p-5 sm:p-6">
        <figcaption v-if="title" class="mb-1 text-base font-semibold text-gray-900 dark:text-white">{{ title }}</figcaption>
        <p v-if="subtitle" class="mb-4 text-sm text-gray-500 dark:text-gray-400">{{ subtitle }}</p>

        <!-- Légende : seulement à partir de 2 séries -->
        <ul v-if="series.length > 1" class="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-700 dark:text-gray-300">
            <li v-for="(s, i) in series" :key="s.name" class="inline-flex items-center gap-2">
                <span class="chart-swatch" :style="{ '--c': color(i) }" />
                {{ s.name }}
            </li>
        </ul>

        <div class="space-y-2.5" role="img" :aria-label="ariaLabel">
            <div v-for="(cat, row) in categories" :key="cat"
                class="group relative grid grid-cols-[minmax(5.5rem,9rem)_1fr] items-center gap-3 rounded-md px-1 -mx-1"
                :class="active === row ? 'bg-gray-100 dark:bg-neutral-900' : ''"
                @mouseenter="active = row" @mouseleave="active = null" @click="active = active === row ? null : row">
                <span class="truncate text-right text-sm text-gray-700 dark:text-gray-300" :title="cat">{{ cat }}</span>

                <div class="flex items-center gap-2 min-w-0">
                    <!-- Empilé : une barre par catégorie ; sinon une barre par série -->
                    <div class="flex-1 min-w-0" :class="stacked ? '' : 'space-y-1'">
                        <div v-if="stacked" class="flex h-4 w-full gap-[2px]">
                            <template v-for="(s, i) in series" :key="s.name">
                                <div v-if="s.values[row]" class="chart-bar h-full"
                                    :class="segmentRadius(row, i)"
                                    :style="{ width: pct(s.values[row]), '--c': color(i) }" />
                            </template>
                        </div>
                        <template v-else>
                            <div v-for="(s, i) in series" :key="s.name" class="flex items-center gap-2">
                                <div class="chart-bar h-3 rounded-r" :style="{ width: pct(s.values[row]), '--c': color(i) }" />
                                <span v-if="series.length === 1 || labels" class="shrink-0 text-xs tabular-nums text-gray-600 dark:text-gray-400">
                                    {{ fmt(s.values[row]) }}
                                </span>
                            </div>
                        </template>
                    </div>
                    <span v-if="stacked" class="shrink-0 text-xs tabular-nums text-gray-600 dark:text-gray-400">
                        {{ fmt(series[0]?.values[row]) }} / {{ fmt(rowTotal(row)) }}
                    </span>
                </div>

                <!-- Infobulle de la ligne survolée -->
                <div v-if="active === row && (series.length > 1 || unit)"
                    class="pointer-events-none absolute right-0 bottom-full z-10 mb-1 rounded-lg border border-default bg-white dark:bg-neutral-900 px-3 py-2 text-xs shadow-lg">
                    <div class="mb-1 font-semibold text-gray-900 dark:text-white">{{ cat }}</div>
                    <div v-for="(s, i) in series" :key="s.name" class="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <span class="chart-swatch" :style="{ '--c': color(i) }" />
                        <span>{{ s.name }}</span>
                        <span class="ml-auto pl-3 font-medium tabular-nums">{{ fmt(s.values[row]) }}{{ unit ? ` ${unit}` : '' }}</span>
                    </div>
                </div>
            </div>
        </div>

        <p v-if="source" class="mt-4 text-xs text-gray-500 dark:text-gray-400">{{ source }}</p>
    </figure>
</template>

<script setup lang="ts">
/**
 * Graphique en barres horizontales, utilisable depuis le Markdown (MDC) :
 *
 * ::bar-chart
 * ---
 * title: Titre
 * categories: [A, B]
 * series:
 *   - name: Série
 *     values: [1, 2]
 * ---
 * ::
 *
 * Une série : valeur affichée au bout de chaque barre. Plusieurs séries : légende,
 * barres groupées (ou empilées avec `stacked`), infobulle au survol.
 */
const props = withDefaults(defineProps<{
    title?: string
    subtitle?: string
    source?: string
    unit?: string
    categories: string[]
    series: { name: string, values: number[] }[]
    stacked?: boolean
    /** Affiche la valeur au bout de chaque barre même avec plusieurs séries */
    labels?: boolean
    /** Valeur de l'échelle complète (ex: 5 pour une note sur 5) ; par défaut, la plus grande valeur */
    max?: number
}>(), {
    stacked: false,
    labels: false
})

/** Palette catégorielle validée (ordre fixe, jamais recyclé) : bleu, orange, aqua */
const PALETTE = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']
const color = (i: number) => PALETTE[i % PALETTE.length]

const active = ref<number | null>(null)

const rowTotal = (row: number) => props.series.reduce((sum, s) => sum + (s.values[row] ?? 0), 0)

const max = computed(() => props.max ?? (props.stacked
    ? Math.max(...props.categories.map((_, row) => rowTotal(row)))
    : Math.max(...props.series.flatMap(s => s.values))))

const pct = (v: number | undefined) => `${max.value ? ((v ?? 0) / max.value) * 100 : 0}%`

const nf = new Intl.NumberFormat('fr-FR')
const fmt = (v: number | undefined) => nf.format(v ?? 0)

/** Arrondi uniquement sur le bout de la barre empilée (dernier segment non nul) */
function segmentRadius(row: number, i: number) {
    const last = props.series.map(s => s.values[row] ?? 0).findLastIndex(v => v > 0)
    return i === last ? 'rounded-r' : ''
}

const ariaLabel = computed(() => {
    const rows = props.categories.map((cat, row) =>
        `${cat} : ${props.series.map(s => `${props.series.length > 1 ? s.name + ' ' : ''}${fmt(s.values[row])}`).join(', ')}`)
    return `${props.title ?? 'Graphique'}. ${rows.join(' ; ')}`
})
</script>

<style scoped>
.bar-chart {
    --chart-1: #257de0;
    --chart-2: #f47230;
    --chart-3: #00b894;
    --chart-4: #f2a600;
}

:global(.dark) .bar-chart {
    --chart-1: #338ced;
    --chart-2: #e76624;
    --chart-3: #00a888;
    --chart-4: #d28e05;
}

.chart-bar {
    background: var(--c);
    min-width: 2px;
    transition: width 0.6s ease;
}

.chart-swatch {
    display: inline-block;
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 3px;
    background: var(--c);
}
</style>
