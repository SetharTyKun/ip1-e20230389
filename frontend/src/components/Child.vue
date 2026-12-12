<script setup lang="ts">
    import { defineProps } from 'vue'

    interface Cat {
        id: number
        name: string
        age: number
    }

    const props = defineProps<{ cat: Cat }>()
    const emit = defineEmits<{ select: [name: string] }>()
</script>

<template>
    <div>
        <p @click="emit('select', cat.name)">{{ cat.name }}</p>œœœ
    </div>
</template>