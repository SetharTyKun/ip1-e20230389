<script setup lang="ts">
    import { computed, onMounted, ref } from 'vue'
    import Carousel from '@/components/Carousel.vue'
    import HowItWorks from '@/components/HowItWorks.vue'
    import About from '@/components/About.vue'
    import { useBooksStore } from '@/stores/books'
    import { storeToRefs } from 'pinia'
    import ScrollableBookList from '@/components/ScrollableBookList.vue'
    import ScrollableCategoryCard from '@/components/ScrollableCategoryCard.vue'
    import { useCategoryStore } from '@/stores/categories'

    const bookStore = useBooksStore()
    const categoryStore = useCategoryStore()
    const { books } = storeToRefs(bookStore)
    const { categories } = storeToRefs(categoryStore)
    
    const selectedCategory = ref('Science')
    const selectedCategoryId = ref<number | null>(null)
    
    // find all children of a category: [1, 2, 4, ...]
    const selectedIds = computed(() => {
        if (selectedCategoryId.value === null) return []
        const children = categories.value
            .filter((c) => c.parent_id === selectedCategoryId.value)
            .map((c) => c.id)
        return [selectedCategoryId.value, ...children]
    })
    
    const visualBooks = computed(() => books.value.filter((b) => selectedIds.value.includes(b.category_id)))
    const availableBooks = computed(() => visualBooks.value.filter((b) => b.copies_available > 0))
    const newArrivalBooks = computed(() => visualBooks.value.filter((b) => [...visualBooks.value].sort((a, b) => b.created_at.localeCompare(a.created_at))))


    onMounted( async () => {
        await Promise.all([bookStore.fetchBooks(), categoryStore.fetchCategories()])
        selectedCategoryId.value = categories.value.find((c) => c.name === selectedCategory.value)?.id ?? null
    })
</script>

<template>
    <div class="bg-white mx-auto max-w-5xl p-4 rounded-lg border border-[#d1cbb7]">
        <p class="text-xl font-semibold mb-4">Welcome to Library Loans</p>

        <Carousel class="mb-8"/>
        <p class="text-xl font-semibold mb-4">Browse the catalogue</p>

        <ScrollableCategoryCard class="mb-8" :selected="selectedCategory" @selectedCategory="(name, id) => { selectedCategory = name; selectedCategoryId = id }"/>

        <!-- All -->
        <div v-if="visualBooks.length" class="pl-4 py-4 bg-[#f5f3eb] rounded-md border border-border mb-6">
            <p class="text-lg mb-3">All in {{ selectedCategory }}</p>
            <ScrollableBookList :books="visualBooks"/>
        </div>
            
        <!-- Available now -->
        <div v-if="availableBooks.length" class="pl-4 py-4 bg-[#f5f3eb] rounded-md border border-border mb-6">
            <p class="text-lg mb-3">Available now</p>
            <ScrollableBookList :books="availableBooks"/>
        </div>

        <!-- New arrivals -->
        <div v-if="newArrivalBooks.length" class="pl-4 py-4 bg-[#f5f3eb] rounded-md border border-border mb-6">
            <p class="text-lg mb-3">New arrivals</p>
            <ScrollableBookList :books="newArrivalBooks"/>
        </div>

        <HowItWorks class="mb-6"/>

        <About />
    </div>
</template>