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
    <div class="bg-white mx-auto max-w-5xl text-normal-text p-4 rounded-lg border border-[#d1cbb7] min-h-[70vh] flex flex-col">
        <p class="text-xl font-semibold mb-2">My bookmarks</p>
        <p v-if="bookmarkedBooks.length" class="text-sm mb-6">{{ bookmarkedBooks.length }} saved books</p>

        <!-- card -->
        <div v-if="bookmarkedBooks.length" v-for="book in bookmarkedBooks" :key="book.id" class="flex justify-between items-center bg-[#f5f3eb] rounded-md border border-border p-3 mb-3">
            <!-- left -->
            <div class="flex gap-4">
                <img v-if="book.cover_url" :src="book.cover_url" alt="" class="object-cover h-20 rounded-sm shadow-md">

                <div>
                    <p class="font-semibold text-base">{{ book.title }}</p>
                    <p class="text-sm">{{ book.author }}</p>
                </div>
            </div>

            <!-- right -->
            <div class="flex gap-3 pr-4">
                <RouterLink :to="`/books/${book.id}`">
                    <button class="duration-100 active:scale-97 text-sm rounded-lg border border-border px-6 py-1 bg-card text-center hover:bg-[#f5f3eb] cursor-pointer">View</button>
                </RouterLink>
                <button @click="bookmarkStore.toggle(book.id)" class="duration-100 active:scale-97 text-sm rounded-lg border border-border px-6 py-1 bg-card text-center text-normal-text hover:bg-[#f5f3eb] cursor-pointer">Remove</button>
            </div>
        </div>

        <div v-else class="flex flex-1 items-center justify-center">
            <p>No bookmark</p>
        </div>
    </div>
</template>