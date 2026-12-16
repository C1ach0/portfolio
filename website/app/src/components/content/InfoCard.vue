<!--
  Encadré avec un titre.
    :::info-card{title="Principe retenu"}
    Texte de l'encadré.
    :::
-->
<template>
    <div class="border border-default rounded-lg p-5 bg-muted/20 space-y-3">
        <h3 v-if="title" class="font-bold">{{ title }}</h3>
        <div class="text-sm text-muted leading-6 space-y-2">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title?: string
}>()
</script>
