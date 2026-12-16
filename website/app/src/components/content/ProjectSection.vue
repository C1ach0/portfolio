<!--
  Section d'une page projet.

  Avec images : texte + galerie sur 2 colonnes (sur mobile, le texte passe au-dessus).
    ::project-section{gallery="left"}
    ---
    images:
      - url: /images/projets/mon-projet/capture.png
        alt: Texte alternatif
        description: Légende affichée en plein écran
    ---
    ## Titre
    Paragraphe...
    ::

  Sans images : texte pleine largeur. `centered` centre le texte, `narrow` réduit la largeur.
-->
<template>
    <section :class="sectionClass">
        <Galery v-if="hasImages && gallery === 'left'" :images="images!" />
        <div class="project-prose" :class="hasImages ? 'space-y-4' : 'space-y-3'">
            <slot />
        </div>
        <Galery v-if="hasImages && gallery !== 'left'" :images="images!" />
    </section>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
    images?: { url: string, alt?: string, description?: string }[]
    gallery?: 'left' | 'right'
    centered?: boolean
    narrow?: boolean
}>(), {
    gallery: 'right',
    centered: false,
    narrow: false
})

const hasImages = computed(() => !!props.images?.length)

const sectionClass = computed(() => {
    if (hasImages.value) {
        return [
            'py-20 flex lg:grid grid-cols-2 gap-8 items-start',
            props.gallery === 'left' ? 'flex-col-reverse' : 'flex-col'
        ]
    }
    return [
        'py-20',
        props.centered ? 'text-center project-prose-centered' : '',
        props.narrow ? 'max-w-lg mx-auto' : props.centered ? 'max-w-3xl mx-auto' : ''
    ]
})
</script>
