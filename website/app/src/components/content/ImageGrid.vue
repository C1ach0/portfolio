<!--
  Grille d'images cliquables avec un titre centré.
    ::image-grid{title="Autres fonctionnalités"}
    ---
    images:
      - url: /images/projets/mon-projet/capture.png
        alt: Texte alternatif
        description: Légende
    ---
    ::
-->
<template>
    <section class="py-20 space-y-5">
        <h2 v-if="title" class="text-center font-bold text-2xl">{{ title }}</h2>
        <div class="flex flex-col lg:grid grid-cols-3 gap-3">
            <ImageDesc v-for="(image, n) in images" :key="n" :image="image" />
        </div>
    </section>
</template>

<script setup lang="ts">
defineProps<{
    title?: string
    images: { url: string, alt?: string, description?: string }[]
}>()
</script>
