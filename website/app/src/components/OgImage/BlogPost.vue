<script lang="ts" setup>
/**
 * Image Open Graph d'un article du blog (1200 × 600), rendue par Satori :
 * uniquement du flexbox, chaque élément qui a plusieurs enfants est en `flex`.
 */
import { computed } from 'vue'

const props = withDefaults(defineProps<{
	title?: string
	description?: string
	headline?: string
	tags?: string[]
	/** Date de publication (YYYY-MM-DD) */
	date?: string
	/** Temps de lecture en minutes */
	readingTime?: number
	/** Texte du bouton en bas à droite */
	cta?: string
}>(), {
	title: 'Article',
	headline: 'Blog',
	cta: "Lire l'article",
	tags: () => []
})

/** Taille du titre selon sa longueur, pour tenir sur 3 lignes au plus */
const titleSize = computed(() => {
	const n = props.title.length
	if (n <= 32) return 76
	if (n <= 60) return 64
	return 52
})

/** La description est coupée proprement pour tenir sur 2 lignes */
const shortDescription = computed(() => {
	const d = props.description ?? ''
	if (d.length <= 130) return d
	return `${d.slice(0, 127).replace(/\s+\S*$/, '')}…`
})

const formattedDate = computed(() => {
	if (!props.date) return null
	const date = new Date(`${props.date}T00:00:00Z`)
	return Number.isNaN(date.getTime())
		? null
		: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)
})
</script>

<template>
	<div :style="{ display: 'flex', position: 'relative', width: '1200px', height: '600px', backgroundColor: '#fffafb', fontFamily: 'Inter' }">
		<!-- Halos de couleur -->
		<div :style="{ display: 'flex', position: 'absolute',
			top: '-260px', right: '-200px', width: '760px', height: '760px', borderRadius: '9999px',
			backgroundImage: 'radial-gradient(circle, rgba(244, 63, 94, 0.28) 0%, rgba(244, 63, 94, 0) 65%)'
		}" />
		<div :style="{ display: 'flex', position: 'absolute',
			bottom: '-320px', left: '-220px', width: '760px', height: '760px', borderRadius: '9999px',
			backgroundImage: 'radial-gradient(circle, rgba(147, 51, 234, 0.16) 0%, rgba(147, 51, 234, 0) 65%)'
		}" />
		<!-- Bande d'accent à gauche -->
		<div :style="{ display: 'flex', position: 'absolute',
			top: '0', left: '0', width: '14px', height: '600px',
			backgroundImage: 'linear-gradient(180deg, #f43f5e 0%, #9333ea 100%)'
		}" />

		<div :style="{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', width: '1200px', height: '600px', padding: '52px 72px 48px 86px' }">
			<!-- En-tête : auteur et rubrique -->
			<section :style="{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }">
				<section :style="{ display: 'flex', flexDirection: 'row', alignItems: 'center' }">
					<div :style="{ display: 'flex', alignItems: 'center', justifyContent: 'center',
						width: '56px', height: '56px', borderRadius: '16px', color: 'white', fontSize: '24px', fontWeight: 700,
						backgroundImage: 'linear-gradient(135deg, #f43f5e 0%, #9333ea 100%)'
					}">MB</div>
					<div :style="{ display: 'flex', flexDirection: 'column', marginLeft: '18px' }">
						<span :style="{ display: 'flex', fontSize: '26px', fontWeight: 700, color: '#0f172a' }">Maxence Bessi</span>
						<span :style="{ display: 'flex', fontSize: '20px', color: '#64748b' }">Développeur full-stack</span>
					</div>
				</section>
				<div :style="{ display: 'flex',
					fontSize: '20px', fontWeight: 700, color: '#e11d48', letterSpacing: '3px',
					padding: '10px 20px', borderRadius: '9999px', border: '2px solid rgba(244, 63, 94, 0.35)', backgroundColor: 'white'
				}">{{ headline.toUpperCase() }}</div>
			</section>

			<!-- Titre, tags et description -->
			<div :style="{ display: 'flex', flexDirection: 'column' }">
				<section v-if="tags.length" :style="{ display: 'flex', flexDirection: 'row', marginBottom: '22px' }">
					<span v-for="tag in tags.slice(0, 4)" :key="tag" :style="{ display: 'flex',
						fontSize: '20px', fontWeight: 700, color: '#be123c', backgroundColor: '#ffe4e6',
						padding: '6px 16px', borderRadius: '9999px', marginRight: '10px'
					}">#{{ tag }}</span>
				</section>
				<div :style="{ display: 'flex',
					fontSize: `${titleSize}px`, fontWeight: 700, color: '#0f172a', lineHeight: 1.08,
					letterSpacing: '-1.5px', maxWidth: '1000px'
				}">{{ title }}</div>
				<div v-if="shortDescription" :style="{ display: 'flex',
					fontSize: '26px', color: '#475569', lineHeight: 1.4, marginTop: '22px', maxWidth: '960px'
				}">{{ shortDescription }}</div>
			</div>

			<!-- Pied : date, lecture, appel à l'action -->
			<section :style="{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }">
				<section :style="{ display: 'flex', flexDirection: 'row', alignItems: 'center', fontSize: '22px', color: '#64748b' }">
					<span v-if="formattedDate" :style="{ display: 'flex' }">{{ formattedDate }}</span>
					<span v-if="formattedDate && readingTime" :style="{ display: 'flex', margin: '0 14px' }">·</span>
					<span v-if="readingTime" :style="{ display: 'flex' }">{{ readingTime }} min de lecture</span>
					<span v-if="formattedDate || readingTime" :style="{ display: 'flex', margin: '0 14px' }">·</span>
					<span :style="{ display: 'flex', color: '#0f172a', fontWeight: 700 }">maxence-bessi.com</span>
				</section>
				<div :style="{
					display: 'flex', alignItems: 'center', fontSize: '24px', fontWeight: 700, color: 'white', padding: '14px 30px', borderRadius: '9999px',
					backgroundImage: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
					boxShadow: '0 10px 30px rgba(225, 29, 72, 0.35)'
				}">{{ cta }} →</div>
			</section>
		</div>
	</div>
</template>
