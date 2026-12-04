<script setup lang="ts">
    import { storeToRefs } from 'pinia'
    import { onMounted, computed } from 'vue'
    import { useBookmarksStore } from '@/stores/bookmarks'
    import { useLoanStore } from '@/stores/loans'
    import { useBooksStore } from '@/stores/books'
    import StatusBadge from '@/components/StatusBadge.vue'
    import type { Book } from '@/types/book'
    import type { Loan } from '@/types/loan'
    import { formatDate } from '@/utils/formatDate'

    const loanStore = useLoanStore()
    const bookStore = useBooksStore()
    const bookmarkStore = useBookmarksStore()

    const { loans } = storeToRefs(loanStore)
    const { books } = storeToRefs(bookStore)

    const joinLoansWithBooks = computed(() => 
        loans.value
            .map((l) => ({ loan: l, book: books.value.find((b) => b.id === l.book_id ) }))
            .filter((row): row is { loan: Loan; book: Book } => row.book !== undefined )
    )
    
    function statusOf(loan: Loan): 'ACTIVE' | 'OVERDUE' | 'RETURNED' {
        if (loan.returned_at) return 'RETURNED'
        return new Date(loan.due_date) < new Date() ? 'OVERDUE' : 'ACTIVE'
    }

    onMounted(() => {
        loanStore.fetchLoans()
        bookStore.fetchBooks()
    })
</script>

<template>
    <!-- content -->
    <div class="bg-white mx-auto max-w-5xl text-normal-text p-4 rounded-lg border border-[#d1cbb7] min-h-[70vh] flex flex-col">
        <p class="text-xl font-semibold mb-6">My loans</p>

        <!-- card -->
        <div v-if="joinLoansWithBooks.length" v-for="row in joinLoansWithBooks" :key="row.loan.id" class="flex justify-between items-center bg-[#f5f3eb] rounded-md border border-border p-3 mb-3">
            <!-- left -->
            <div class="flex gap-4">
                <img v-if="row.book.cover_url" :src="row.book.cover_url" alt="" class="object-cover w-15 h-20 rounded-sm shadow-md">

                <div>
                    <p class="font-semibold text-base">{{ row.book.title }}</p>
                    <p class="text-sm">{{ row.book.author }}</p>
                    <StatusBadge :status="statusOf(row.loan)" class="mt-3"/>
                </div>
            </div>

            <!-- right -->
            <div class="flex justify-center items-center gap-10 pr-4">
                <div class="flex flex-col items-center gap-1">
                    <p class="text-sm">BORROWED</p>
                    <p class="font-semibold text-sm">{{ formatDate(row.loan.borrowed_at) }}</p>
                </div>

                <div class="flex flex-col items-center gap-1">
                    <p class="text-sm">DUE</p>
                    <p class="font-semibold text-sm">{{ formatDate(row.loan.due_date) }}</p>
                </div>

                <RouterLink :to="`/books/${row.book.id}`">
                    <button class="duration-100 active:scale-97 text-sm rounded-lg border border-border px-6 py-1 bg-card text-center hover:bg-[#f5f3eb] cursor-pointer">View</button>
                </RouterLink>
            </div>
        </div>

        <div v-else class="flex flex-1 items-center justify-center">
            <p>No loan</p>
        </div>
    </div>
</template>