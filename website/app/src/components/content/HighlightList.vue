<!--
  Liste de points mis en avant par une bordure rose à gauche.
    :highlight-list{:items='["Ce que j\'ai appris", "Autre point"]'}
-->
<template>
    <div class="grid gap-3">
        <div v-for="item in items" :key="item" class="border-l-2 border-rose-500 pl-4 py-1 text-muted">
            {{ item }}
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    items: string[]
}>()
</script>
