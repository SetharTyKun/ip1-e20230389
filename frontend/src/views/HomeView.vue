<script setup lang="ts">
    import { ref } from 'vue'

    import Carousel from '@/components/Carousel.vue'
    import CategoryCarousel from '@/components/CategoryCarousel.vue'
    import BookList from '@/components/BookList.vue'
    import HowItWorks from '@/components/HowItWorks.vue'
    import About from '@/components/About.vue'
    const selected = ref('Science')

</script>

<template>
    <!-- background -->
    <div class="bg-paper">

        <!-- content -->
        <div class="bg-white mx-auto max-w-5xl p-4 rounded-lg border border-[#d1cbb7]">
            <p class="text-xl font-semibold mb-4">Welcome to Library Loans</p>

            <Carousel class="mb-8"/>
            
            <p class="text-xl font-semibold mb-4">Browse the catalogue</p>

            <CategoryCarousel class="mb-8" :selected="selected" @select="selected = $event"/>

            <BookList :selected="selected" class="mb-8"/>
            
            <HowItWorks class="mb-6"/>

            <About />
        </div>
    </div>
</template>