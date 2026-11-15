<script setup lang="ts">
    import type { Book } from '@/types/book'
    import { storeToRefs } from 'pinia'
    import { useBooksStore } from '@/stores/books'
    import { computed, onMounted } from 'vue'

    const books: Book[] = [
        {
            id: 1,
            title: "Clean Code",
            author: "Robert C. Martin",
            isbn: "978-0132350884",
            description: "A handbook of agile software craftsmanship.",
            category_id: 2,
            copies_total: 4,
            copies_available: 2,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780132350884-M.jpg",
            created_at: "2026-10-01T00:00:00.000Z",
            updated_at: null,
        },
        {
            id: 2,
            title: "The Pragmatic Programmer",
            author: "Andrew Hunt, David Thomas",
            isbn: "978-0135957059",
            description: "Practical advice for working programmers.",
            category_id: 2,
            copies_total: 2,
            copies_available: 1,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780135957059-M.jpg",
            created_at: "2026-10-01T07:13:00.000Z",
            updated_at: null,
        },
        {
            id: 9,
            title: "1984",
            author: "George Orwell",
            isbn: "978-0451524935",
            description: "A dystopian novel about surveillance and control.",
            category_id: 5,
            copies_total: 4,
            copies_available: 3,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780451524935-M.jpg",
            created_at: "2026-10-08T08:44:00.000Z",
            updated_at: null,
        },
        {
            id: 13,
            title: "Cosmos",
            author: "Carl Sagan",
            isbn: "9780345539434",
            description: "A tour of the universe and our place in it.",
            category_id: 1,
            copies_total: 4,
            copies_available: 4,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780345539434-M.jpg",
            created_at: "2026-10-12T12:36:00.000Z",
            updated_at: null,
        },
        {
            id: 14,
            title: "A Brief History of Time",
            author: "Stephen Hawking",
            isbn: "9780553380163",
            description: "From the Big Bang to black holes.",
            category_id: 1,
            copies_total: 2,
            copies_available: 0,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780553380163-M.jpg",
            created_at: "2026-10-13T19:49:00.000Z",
            updated_at: null,
        },
        {
            id: 25,
            title: "Dracula",
            author: "Bram Stoker",
            isbn: "9780141439846",
            description: "The classic vampire novel.",
            category_id: 8,
            copies_total: 4,
            copies_available: 4,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780141439846-M.jpg",
            created_at: "2026-10-23T00:12:00.000Z",
            updated_at: null,
        },
        {
            id: 28,
            title: "Dune",
            author: "Frank Herbert",
            isbn: "9780441172719",
            description: "Politics and spice on the desert planet Arrakis.",
            category_id: 9,
            copies_total: 3,
            copies_available: 3,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780441172719-M.jpg",
            created_at: "2026-10-26T21:51:00.000Z",
            updated_at: null,
        },
        {
            id: 31,
            title: "Pride and Prejudice",
            author: "Jane Austen",
            isbn: "9780141439518",
            description: "Elizabeth Bennet and Mr Darcy in Regency England.",
            category_id: 10,
            copies_total: 4,
            copies_available: 4,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780141439518-M.jpg",
            created_at: "2026-10-29T18:30:00.000Z",
            updated_at: null,
        },
        {
            id: 35,
            title: "Harry Potter and the Sorcerer's Stone",
            author: "J.K. Rowling",
            isbn: "9780590353427",
            description: "A boy learns he is a wizard.",
            category_id: 11,
            copies_total: 3,
            copies_available: 2,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780590353427-M.jpg",
            created_at: "2026-11-02T22:22:00.000Z",
            updated_at: null,
        },
        {
            id: 23,
            title: "Maus I: A Survivor's Tale",
            author: "Art Spiegelman",
            isbn: "9780679406419",
            description: "The Holocaust told with mice and cats.",
            category_id: 7,
            copies_total: 3,
            copies_available: 2,
            active: true,
            cover_url: "https://covers.openlibrary.org/b/isbn/9780679406419-M.jpg",
            created_at: "2026-10-21T10:46:00.000Z",
            updated_at: null,
        },
    ]
    
    const props = defineProps<{ selected: string }>()

</script>

<template>
    <div>
        <p class="text-xl font-semibold mb-4">{{ selected }}</p>

        <div class="p-4 bg-[#f5f3eb] rounded-md border border-border">

            <p class="text-lg mb-3">Trending in {{ selected }}</p>
            <div class="flex gap-6 mb-8 overflow-x-auto pb-3 scrollbar-thin [scrollbar-color:var(--color-paper)_transparent]">
                <div v-for="book in books" :key="book.id" class="w-30 shrink-0 flex flex-col gap-2">
                    <img :src="book.cover_url!" alt="" class="w-30 h-48 object-cover rounded-sm shadow-md">
                    <button class="text-[12px] bg-button text-white border border-[#105aa6] rounded-md shadow-md py-0.5 cursor-pointer duration-100 active:scale-97">View details</button>
                </div>
            </div>

            <p class="text-lg mb-3">New Arrivals</p>
            <div class="flex gap-6 overflow-x-auto pb-3 scrollbar-thin [scrollbar-color:var(--color-paper)_transparent]">
                <div v-for="book in books" :key="book.id" class="w-30 shrink-0 flex flex-col gap-2">
                    <img :src="book.cover_url!" alt="" class="w-30 h-48 object-cover rounded-sm shadow-md">
                    <button class="text-[12px] bg-button text-white border border-[#105aa6] rounded-md shadow-md py-0.5 cursor-pointer duration-100 active:scale-97">View details</button>
                </div>
            </div>
            
        </div>
    </div>
</template>