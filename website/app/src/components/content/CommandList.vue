<!--
  Liste de commandes avec leur description.
    :::command-list
    ---
    items:
      - command: npm run dev
        description: Démarre le serveur de développement
    ---
    :::
-->
<template>
    <div class="grid gap-3">
        <div v-for="item in items" :key="item.command"
            class="border border-default rounded-lg p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <UKbd class="kdb-text shrink-0">{{ item.command }}</UKbd>
            <p class="text-sm text-muted">{{ item.description }}</p>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    items: { command: string, description: string }[]
}>()
</script>
