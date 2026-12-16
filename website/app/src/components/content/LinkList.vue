<!--
  Liste de liens externes.
    :::link-list
    ---
    items:
      - label: Documentation
        href: https://exemple.com
    ---
    :::
-->
<template>
    <div class="grid gap-3">
        <a v-for="item in items" :key="item.href" :href="item.href" target="_blank" rel="noopener"
            class="border border-default rounded-lg px-4 py-3 flex items-center justify-between gap-4 hover:border-rose-500 transition-colors">
            <span>{{ item.label }}</span>
            <UIcon name="i-lucide-external-link" class="text-muted shrink-0" />
        </a>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    items: { label: string, href: string }[]
}>()
</script>
