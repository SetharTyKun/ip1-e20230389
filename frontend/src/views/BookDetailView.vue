<script setup lang="ts">
    import { useBooksStore } from '@/stores/books'
    import { storeToRefs } from 'pinia'
    import { onMounted } from 'vue'
    import { useRoute } from 'vue-router'

    const route = useRoute()
    const id = Number(route.params.id)
    const store = useBooksStore()
    const { book } = storeToRefs(store)

    onMounted(() => store.fetchBookById(id))
</script>

<template>
    <div class="flex justify-center items-center">
        <h1 class="text-5xl">Book Detail View</h1>
        <h1>{{ book?.title ?? 'Not found'}}</h1>
    </div>
</template>