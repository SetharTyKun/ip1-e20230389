<script setup lang="ts">
    import BookCard from './BookCard.vue'
    import type { Book } from '@/types/book.ts';

    const props = defineProps<{ books: Book[] }>()
</script>

<template>
    <div class="flex gap-6 overflow-x-auto pb-3 scrollbar-thin [scrollbar-color:var(--color-paper)_transparent]">
        <BookCard v-for="book in books" :key="book.id" :book="book"/>
    </div>
</template>