<script setup lang="ts">
    import bookmarkIcon from '@/assets/icons/bookmark.svg'
    import SearchIcon from '@/assets/icons/search-bar.svg'
    import myLoanIcon from '@/assets/icons/my-loans.svg'
    import { useRouter } from 'vue-router'
    import { ref } from 'vue'

    const router = useRouter()
    const search = ref('')

    function submitSearch() {
        router.push({ name: 'books', query: { q: search.value.trim() }})
    }
</script>

<template>
    <!-- main-header -->
    <div class="bg-header p-2 text-white">
        <div class="pl-4">
            <RouterLink to="/">Library Loans</RouterLink>
        </div>
    </div>

    <!-- sub-header -->
    <div class="mx-auto max-w-5xl max-h-9 flex items-center py-8">
        
        <!-- Buttons -->
        <div class="flex flex-1 gap-4">
            <RouterLink to="/my-loans" class="flex shrink-0 gap-2 pl-3 pr-4 py-1 rounded-lg min-h-full cursor-pointer hover:bg-[#d1cbb7]">
                <img :src="myLoanIcon" alt="">
                <p class="text-normal-text whitespace-nowrap">My loans</p>
            </RouterLink>
            <RouterLink to="/bookmarks" class="flex shrink-0 gap-2 pl-3 pr-4 py-1 rounded-lg min-h-full cursor-pointer hover:bg-[#d1cbb7]">
                <img :src="bookmarkIcon" alt="">
                <p class="text-normal-text whitespace-nowrap">Bookmarks</p>
            </RouterLink>
        </div>

        <!-- Search input & Login button -->
        <div class="flex gap-4">
            <div class="relative flex">
                <input
                    v-model="search"
                    @keydown.enter="submitSearch"
                    type="search"
                    placeholder="Search"
                    class="w-full rounded-lg border border-gray-300 bg-white py-1 pl-2 pr-8 min-h-full focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
                />
                <img
                    :src="SearchIcon"
                    alt=""
                    class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                >
            </div>

            <RouterLink to="/login" class="bg-button active:scale-97 text-white px-3 py-1 rounded-lg border border-[#105aa6] min-h-full cursor-pointer">
                Login
            </RouterLink>
        </div>
    </div>
</template>