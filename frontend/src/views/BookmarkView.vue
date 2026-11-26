<script setup lang="ts">
    import { storeToRefs } from 'pinia'
    import { onMounted, computed } from 'vue'
    import { useBookmarksStore } from '@/stores/bookmarks'
    import { useBooksStore } from '@/stores/books'

    const bookStore = useBooksStore()
    const bookmarkStore = useBookmarksStore()
    const { books } = storeToRefs(bookStore)
    const { bookmarks } = storeToRefs(bookmarkStore)

    const bookmarkedBooks = computed(() => books.value.filter((b) => bookmarks.value.includes(b.id)))

    onMounted(() => bookStore.fetchBooks())
</script>

<template>
    <!-- content -->
    <div class="bg-white mx-auto max-w-5xl p-4 rounded-lg border border-[#d1cbb7]">
        <p class="text-xl font-semibold mb-2">My bookmarks</p>
        <p class="text-sm text-normal-text mb-4">{{ bookmarkedBooks.length }} saved books</p>

        <!-- card -->
        <div v-for="book in bookmarkedBooks" :key="book.id" class="flex justify-between items-center bg-[#f5f3eb] rounded-md border border-border p-3 mb-3">
            <!-- left -->
            <div class="flex gap-3">
                <img v-if="book.cover_url" :src="book.cover_url" alt="" class="object-cover h-20 rounded-sm">

                <div>
                    <p class="font-semibold text-base">{{ book.title }}</p>
                    <p class="text-sm text-normal-text">{{ book.author }}</p>
                </div>
            </div>

            <!-- right -->
            <div class="flex gap-3">
                <button class="rounded-lg border border-border px-2 py-1 bg-card text-center text-normal-text hover:bg-[#f5f3eb] cursor-pointer">View</button>
                <button class="rounded-lg border border-border px-2 py-1 bg-card text-center text-normal-text hover:bg-[#f5f3eb] cursor-pointer">Remove</button>
            </div>
        </div>
    </div>
</template>