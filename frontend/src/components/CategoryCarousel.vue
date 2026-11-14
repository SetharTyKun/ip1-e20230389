<script setup lang="ts">
    import { ref } from 'vue'

    interface Card {
        title: string,
        cover_url: string[]
    }

    const cards: Card[] = [
        {
            title: "Science",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780553380163-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780345539434-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780198788607-M.jpg",
            ]
        },
        {
            title: "Fantasy",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780553593716-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780590353427-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780547928210-M.jpg",
            ]
        },
        {
            title: "Horror",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780141439846-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780307743657-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780141439471-M.jpg",
            ]
        },
        {
            title: "Comics",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780679406419-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9781401245252-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780785190219-M.jpg",
            ]
        },
        {
            title: "Sci-Fi",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780441569595-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780441172719-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780553293357-M.jpg",
            ]
        },
        {
            title: "Romance",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780141441146-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780141439518-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780143124542-M.jpg",
            ]
        },
        {
            title: "Literature",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780060883287-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780743273565-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780316769488-M.jpg",
            ]
        },
        {
            title: "History",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780393317558-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780062316097-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780553296983-M.jpg",
            ]
        },
        {
            title: "Mystery",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780062073488-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780062693662-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780307949486-M.jpg",
            ]
        },
        {
            title: "Thriller",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780312924584-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780307588371-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780307474278-M.jpg",
            ]
        },
        {
            title: "Children",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780064400558-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780399226908-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780060254926-M.jpg",
            ]
        },
        {
            title: "Philosophy",
            cover_url: [
                "https://covers.openlibrary.org/b/isbn/9780374530716-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780812968255-M.jpg",
                "https://covers.openlibrary.org/b/isbn/9780140441185-M.jpg",
            ]
        },
    ]
    
    const fan = [
        'left-0 bottom-0 h-16 w-11 -rotate-6 group-hover/chip:-rotate-12 group-hover/chip:-translate-x-1',
        'left-1/2 -translate-x-1/2 bottom-2 h-16 w-11 z-10 group-hover/chip:-translate-y-1',
        'right-0 bottom-0 h-16 w-11 rotate-6 group-hover/chip:rotate-12 group-hover/chip:translate-x-1',
    ]

    const props = defineProps<{ selected: string }>()
    const emit = defineEmits<{ select: [string] }>()

</script>

<template>
    <!-- carousel -->
    <div class="flex overflow-x-auto pl-1 pb-3 scrollbar-thin [scrollbar-color:var(--color-border)_transparent]">

        <!-- card -->
        <button @click="emit('select', card.title)" v-for="card in cards" :key="card.title" class="group/chip snap-start shrink-0 w-25 mr-2 flex flex-col items-center rounded-lg pt-3 pb-2 transition cursor-pointer duration-100 active:scale-97" :class="selected === card.title ? 'bg-blue-50 border border-blue-300' : 'border border-border hover:bg-card' ">
            <div class="relative h-20 w-22">
                <img v-for="(url, i) in card.cover_url" :key="i" :src="url" alt="" class="absolute rounded-sm object-cover shadow-md transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none" :class="fan[i]"/>
            </div>

            <p class="mt-2 text-sm font-semibold">{{ card.title }}</p>
        </button>
    </div>
</template>
