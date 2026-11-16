<script setup lang="ts">
    import { computed } from 'vue'

    const props = defineProps<{ status: 'ACTIVE' | 'OVERDUE' | 'RETURNED', label?: string }>()

    const styles = { ACTIVE: 'bg-[#2f6b3a]', OVERDUE: 'bg-[#9b2c2c]', RETURNED: 'bg-[#7a7467]' }

    const color = computed(() => styles[props.status])
</script>

<template>
    <span class="inline-block rounded-[3px] px-2 py-1.5 text-[11px] font-semibold uppercase leading-none tracking-wider text-white" :class="color">
        {{ label ?? status }}
    </span>
</template>