<script setup lang="ts">
import { useBooksStore } from '@/stores/books';
import { useCategoryStore } from '@/stores/categories';
import { storeToRefs } from 'pinia';
import { compile, computed, onMounted } from 'vue';

    const props = defineProps<{ selected: string }>()
    const emit = defineEmits<{ selectedCategory: [name: string, id: number] }>()
    
    const categoryStore = useCategoryStore()
    const bookStore = useBooksStore()
    const { categories } = storeToRefs(categoryStore)
    const { books } = storeToRefs(bookStore)

    const parentCategories = computed(() => categories.value?.filter((c) => c.parent_id === null))
    const coversByCategory = computed(() => {
        const result: Record<number, string[]> = {}

        // loop through parentCategories: 12 times
        for(const parent of parentCategories.value) {

            // create a list that contains parent category and its child category: [1, 2, 3, 5, 6]
            const ids = [
                parent.id,
                ...categories.value                             // ... means unwrap []
                    .filter((c) => c.parent_id === parent.id)   // find the child category
                    .map((c) => c.id)                           // take only id
            ]

            // insert new entry into result object
            result[parent.id] = books.value
                .filter((b) => ids.includes(b.category_id) && b.cover_url)
                .slice(0, 3)
                .map((b) => b.cover_url as string)
        }

        return result       // { 12: ['urlA', 'urlB', 'urlC'], 14: ['urlD', 'urlE', 'urlF'] }
    })
    
    const fan = [
        'left-0 bottom-0 h-16 w-11 -rotate-6 group-hover/chip:-rotate-12 group-hover/chip:-translate-x-1',
        'left-1/2 -translate-x-1/2 bottom-2 h-16 w-11 z-10 group-hover/chip:-translate-y-1',
        'right-0 bottom-0 h-16 w-11 rotate-6 group-hover/chip:rotate-12 group-hover/chip:translate-x-1',
    ]

    onMounted(() => {
        if(categories.value.length === 0) categoryStore.fetchCategories()
        if(books.value.length === 0) bookStore.fetchBooks()
    })

</script>

<template>
    <!-- carousel -->
    <div class="flex overflow-x-auto pl-1 pb-3 scrollbar-thin [scrollbar-color:var(--color-border)_transparent]">

        <!-- card -->
        <button @click="emit('selectedCategory', category.name, category.id)" v-for="category in parentCategories" :key="category.id" class="group/chip snap-start shrink-0 w-25 mr-2 flex flex-col items-center rounded-lg pt-3 pb-2 transition cursor-pointer duration-100 active:scale-97" :class="selected === category.name ? 'bg-blue-50 border border-blue-300' : 'border border-border hover:bg-card' ">
            <div class="relative h-20 w-22">
                <img v-for="(url, i) in coversByCategory[category.id]" :key="i" :src="url" alt="" class="absolute rounded-sm object-cover shadow-md transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none" :class="fan[i]"/>
            </div>

            <p class="mt-2 text-sm font-semibold">{{ category.name }}</p>
        </button>
    </div>
</template>
