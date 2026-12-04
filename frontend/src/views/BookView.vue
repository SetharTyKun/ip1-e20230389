<script setup lang="ts">
    import { computed, onMounted } from 'vue'
    import { storeToRefs } from 'pinia'
    import { useBooksStore } from '@/stores/books'
    import { useRoute } from 'vue-router'

    const route = useRoute()
    const store = useBooksStore()
    const { books } = storeToRefs(store)

    const pageSize = 10

    const q = computed(() => String(route.query.q ?? '').trim().toLowerCase())
    const page = computed(() => {
        const n = Number(route.query.page)
        return (Number.isInteger(n) && n >= 1) ? n : 1
    })
    const results = computed(() => books.value.filter((b) => b.title.toLowerCase().includes(q.value) || b.author.toLowerCase().includes(q.value)))
    const total = computed(() => results.value.length)
    const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize)))
    const currentPage = computed(() => Math.min(page.value, totalPages.value))
    const visibleBooks = computed(() => {
        const start = (currentPage.value - 1) * pageSize
        return results.value.slice(start, start + pageSize)
    })

    const pageNumbers = computed<(number | '...')[]>(() => {
        const total = totalPages.value
        const current = currentPage.value

        // few pages: show all of them
        if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

        let start = Math.max(2, current - 1)
        let end = Math.min(total - 1, current + 1)
        if (current <= 3) end = 4                 // near the start: 1 2 3 4 … last
        if (current >= total - 2) start = total - 3 // near the end: 1 … last-3 … last

        const pages: (number | '...')[] = [1]
        if (start > 2) pages.push('...')
        for (let i = start; i <= end; i++) pages.push(i)
        if (end < total - 1) pages.push('...')
        pages.push(total)
        return pages
    })

    onMounted(() => store.fetchBooks())
</script>

<template>
    <!-- content -->
    <div class="bg-white mx-auto max-w-5xl text-normal-text p-4 rounded-lg border border-[#d1cbb7] min-h-[80vh] flex flex-col">
        <div class="flex-1 flex flex-col">
            <!-- Title -->
            <p v-if="q" class="text-xl font-semibold">Result for "{{ q }}"</p>
            <p v-else class="text-xl font-semibold">Books</p>
            <p class="text-sm mb-6">{{ total }} books found</p>

            <!-- card -->
            <div v-for="book in visibleBooks" :key="book.id" class="flex justify-between items-center bg-[#f5f3eb] rounded-md border border-border p-3 mb-3">
                <!-- left -->
                <div class="flex gap-4">
                    <img v-if="book.cover_url" :src="book.cover_url" alt="" class="object-cover h-25 rounded-sm shadow-md">

                    <div>
                        <p class="font-semibold text-base">{{ book.title }}</p>
                        <p class="text-sm">{{ book.author }}</p>
                    </div>
                </div>

                <!-- right -->
                <div class="flex justify-center items-center gap-10 pr-4">
                    <RouterLink
                        :to="`/books/${book.id}`"
                        class="inline-block duration-100 active:scale-97 text-sm rounded-lg border border-border px-6 py-1 bg-card text-center hover:bg-[#f5f3eb]"
                    >View</RouterLink>
                </div>
            </div>

            <!-- empty -->
            <div v-if="!visibleBooks.length" class="flex flex-1 items-center justify-center">
                <p>No books found</p>
            </div>
        </div>

        <!-- Page & Navigator -->
        <div v-if="totalPages > 1" class="flex justify-between items-center mt-4">
            <!-- Page X of Total -->
            <div class="pl-4">
                <p>Page {{ currentPage }} of {{ totalPages }}</p>
            </div>

            <!-- right -->
            <div class="flex justify-center items-center gap-2">
                <!-- Previous -->
                <RouterLink
                    :to="{ name: 'books', query: { q: route.query.q, page: currentPage - 1 } }"
                    class="inline-block text-[14px] text-normal-text border border-border rounded-md py-1 px-4 duration-100 active:scale-97 bg-card hover:bg-[#f5f3eb]"
                    :class="{ 'pointer-events-none opacity-50': currentPage <= 1 }"
                    :aria-disabled="currentPage <= 1"
                    :tabindex="currentPage <= 1 ? -1 : 0"
                >Previous</RouterLink>

                <!-- Numbers -->
                <div v-for="(p, i) in pageNumbers" :key="i">
                    <span v-if="p === '...'" class="px-2 text-normal-text">…</span>

                    <RouterLink
                        v-else
                        :to="{ name: 'books', query: { q: route.query.q, page: p } }"
                        class="inline-block text-[14px] text-normal-text border border-border rounded-md py-1 px-4 duration-100 active:scale-97"
                        :class="p === currentPage ? 'bg-[#ece9dc] border-[#cdc6ae]' : 'bg-card hover:bg-[#f5f3eb]'"
                    >{{ p }}</RouterLink>
                </div>

                <!-- Next -->
                <RouterLink
                    :to="{ name: 'books', query: { q: route.query.q, page: currentPage + 1 } }"
                    class="inline-block text-[14px] text-normal-text border border-border rounded-md py-1 px-4 duration-100 active:scale-97 bg-card hover:bg-[#f5f3eb]"
                    :class="{ 'pointer-events-none opacity-50': currentPage >= totalPages }"
                    :aria-disabled="currentPage >= totalPages"
                    :tabindex="currentPage >= totalPages ? -1 : 0"
                >Next</RouterLink>
            </div>
        </div>
    </div>
</template>