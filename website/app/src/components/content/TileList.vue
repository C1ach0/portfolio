<!--
  Liste de points sous forme de tuiles (2 colonnes).
    :tile-list{:items='["Point 1", "Point 2"]'}
-->
<template>
    <ul class="grid sm:grid-cols-2 gap-3">
        <li v-for="item in items" :key="item" class="border border-default rounded-lg px-4 py-3 text-sm text-muted">
            {{ item }}
        </li>
    </ul>
</template>

<script setup lang="ts">
defineProps<{
    items: string[]
}>()
</script>
