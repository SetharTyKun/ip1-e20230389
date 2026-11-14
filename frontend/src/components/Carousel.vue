<script setup lang="ts">
    import searchIcon from '@/assets/icons/search.svg'
    import loanIcon from '@/assets/icons/loan.svg'
    import deskIcon from '@/assets/icons/desk.svg'
    import availabilityIcon from '@/assets/icons/availability.svg'

    import { ref, computed } from 'vue'

    interface Card {
        id: number,
        title: string,
        description: string,
        icon: string
    }

    const cards: Card[] = [
        { id: 1, title: 'Search catalogue', description: 'Find books by title or author, and filter', icon: searchIcon },
        { id: 2, title: 'Check availability', description: 'See how many copies are free', icon: availabilityIcon },
        { id: 3, title: 'Borrow at the desk', description: 'A librarian records your loan and the due date', icon: deskIcon },
        { id: 4, title: 'Track your loans', description: 'See your due dates and overdue books', icon: loanIcon },
    ]

    const index = ref(0)
    const visible = 3
    const step = 328
    const canNext = computed(() => index.value < cards.length - visible)
    const canPrev = computed(() => index.value > 0)
    

    function next() {
        if (canNext.value) index.value++
    }

    function prev() {
        if (canPrev.value) index.value--
    }

</script>

<template>
    <!-- carrousel -->
    <div class="relative group">
        <div class="overflow-hidden">
            <div class="flex transition-transform duration-300" :style="{ transform: `translateX(-${index * step}px)` }">

                <!-- card -->
                <div v-for="card in cards" :key="card.id" class="shrink-0 flex justify-evenly items-center bg-card px-2 py-1 rounded-lg border border-border mr-3 w-[320px] gap-4">
                    <div class="flex justify-center items-center">
                        <img :src="card.icon" alt=""/>
                    </div>
                    <div>
                        <h3 class="font-semibold">{{ card.title }}</h3>
                        <p class="text-sm text-normal-text">{{ card.description }}</p>
                    </div>
                </div>
                
            </div>
        </div>

        <!-- left arrow -->
        <button v-if="canPrev" @click="prev"
            class="absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-7 h-14 rounded-full bg-card shadow-lg flex items-center justify-center hover:bg-gray-50 cursor-pointer opacity-0 group-hover:opacity-100 border border-border active:scale-90 transition duration-100">
            <svg class="w-5 h-5 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 5l-7 7 7 7" />
            </svg>
        </button>

        <!-- right arrow -->
        <button v-if="canNext" @click="next"
            class="absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-7 h-14 rounded-full bg-card shadow-lg flex items-center justify-center hover:bg-gray-50 cursor-pointer opacity-0 group-hover:opacity-100 border border-border active:scale-90 transition duration-100">
            <svg class="w-5 h-5 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 5l7 7-7 7" />
            </svg>
        </button>
    </div>
</template>