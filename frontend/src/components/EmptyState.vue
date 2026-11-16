<script setup lang="ts">
    const props = defineProps<{ title: string, message: string }>()
</script>

<template>
    <div class="flex flex-col items-center gap-2 py-12 text-center">
        <p class="text-lg font-semibold text-normal-text">{{ title }}</p>
        <p class="max-w-sm text-sm text-normal-text/70">{{ message }}</p>
    </div>  
</template>