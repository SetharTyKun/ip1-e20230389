<script setup lang="ts">
    import backArrow from '@/assets/icons/back-arrow.svg'
    import bookmarkIconUnfilled from "@/assets/icons/bookmark.svg"
    import bookmarkIconFilled from '@/assets/icons/bookmark-filled.svg'
    import ScrollableBookList from '@/components/ScrollableBookList.vue'
    import { useBookmarksStore } from '@/stores/bookmarks'
    import { useBooksStore } from '@/stores/books'
    import { storeToRefs } from 'pinia'
    import { onMounted, computed, watch } from 'vue'
    import { useRoute } from 'vue-router'

    const route = useRoute()
    const bookStore = useBooksStore()
    const bookmarkStore = useBookmarksStore()

    const { books, book } = storeToRefs(bookStore)

    const alternatives = computed(() => books.value.filter((b) => b.category_id === book.value?.category_id && b.id !== book.value.id).slice(0, 10))
    const sameAuthorBooks = computed(() => books.value.filter((b) => b.author === book.value?.author && b.id !== book.value.id).slice(0, 10))

    watch(() => route.params.id, (newId) => {
        bookStore.fetchBookById(Number(newId))
        window.scrollTo({ top: 0 })
    }, { immediate: true })

    onMounted(() => {
        if(books.value.length === 0) bookStore.fetchBooks()
    })

</script>

<template>
    <!-- content -->
    <div class="bg-white mx-auto max-w-5xl p-4 rounded-lg border border-[#d1cbb7] text-normal-text">
        <!-- back arrow -->
        <RouterLink to="/">
            <img :src="backArrow" alt="back" class="mb-3 inline-block hover:bg-[#f5f3eb] p-0.5 hover:rounded-lg"> 
        </RouterLink>

        <!-- Book detail -->
        <div v-if="book" class="flex gap-6 mb-6">
            <!-- left -->
            <div class="flex flex-col gap-3 border border-border rounded-lg p-4">
                <!-- img -->
                <img v-if="book.cover_url" :src="book.cover_url" :alt="`Cover of ${book.title}`" class="h-65 w-45 rounded object-cover shadow" />
                <div v-else class="flex h-65 w-45 items-center justify-center rounded bg-border p-4 text-center text-normal-text/70">
                    {{ book.title }}
                </div>

                <button @click="bookmarkStore.toggle(book.id)" class="rounded-lg border border-border py-0.5 bg-card text-center text-normal-text hover:bg-[#f5f3eb] cursor-pointer duration-100 active:scale-97 flex justify-center items-center gap-2 mt-auto">
                    <img :src="bookmarkStore.isBookmarked(book.id) ? bookmarkIconFilled : bookmarkIconUnfilled" alt="" class="h-5 w-5">
                    <p>Bookmark</p>
                </button>
            </div>

            <!-- right -->
            <div class="flex-2">

                <!-- Header -->
                <section class="mb-4">
                    <p class="text-xl font-semibold">{{ book.title }}</p>
                    <p class="text-sm mb-2">By {{ book.author }}</p>
                    <div class="flex gap-4">
                        <p class="rounded-[3px] px-1.5 py-1.5  text-[11px] font-semibold uppercase leading-none tracking-wider text-white" :class="book.copies_available > 0 ? 'bg-green-700' : 'bg-red-700'">
                            {{ book.copies_available > 0 ? 'AVAILABLE' : 'NOT AVAILABLE' }}
                        </p>
                        <p>Shelf {{ book.shelf_location }}</p>
                    </div>
                </section>

                <!-- Description -->
                <section class="mb-4">
                    <p class="text-lg font-semibold mb-1">Description</p>
                    <p>{{ book.description }}</p>
                </section>

                <!-- Details -->
                <section>
                    <p class="text-lg font-semibold mb-1">Details</p>
                    <div class="grid grid-cols-2 max-w-60">
                        <p>ISBN</p>
                        <p>{{ book.isbn }}</p>
                        <p>Category</p>
                        <p>{{ book.category_id }}</p>
                        <p>Published</p>
                        <p>{{ book.published_year }}</p>
                        <p>Pages</p>
                        <p>{{ book.total_pages }}</p>
                        <p>Added</p>
                        <p>1 Oct 2026</p>
                    </div>
                </section>
            </div>
        </div>

        <!-- Alternative -->
        <div v-if="alternatives.length" class="pl-4 py-4 bg-[#f5f3eb] rounded-md border border-border mb-6">
            <p class="text-lg mb-3">Alternatives</p>
            <ScrollableBookList :books="alternatives"/>
        </div>

        <!-- Same author books -->
        <div v-if="sameAuthorBooks.length" class="pl-4 py-4 bg-[#f5f3eb] rounded-md border border-border mb-6">
            <p class="text-lg mb-3">Same author</p>
            <ScrollableBookList :books="sameAuthorBooks"/>
        </div>
    </div>
</template>
