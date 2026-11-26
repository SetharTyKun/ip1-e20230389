<script setup lang="ts">
    import bookmarkIcon from '@/assets/icons/bookmark.svg'
    import SearchIcon from '@/assets/icons/search-bar.svg'
    import myLoanIcon from '@/assets/icons/my-loans.svg'
</script>

<template>
    <!-- main-header -->
    <div class="bg-header p-2 text-white">
        <div class="mx-auto max-w-5xl flex justify-between">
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
            <div class="flex relative">
                <input
                    type="search"
                    placeholder="Search"
                    class="rounded-lg border border-gray-300 bg-white px-2 py-1 min-h-full"
                />
                <img :src="SearchIcon" alt="" class="absolute right-1 top-1.5">
            </div>

            <RouterLink to="/login" class="bg-button text-white px-3 py-1 rounded-lg border border-[#105aa6] min-h-full cursor-pointer">
                Login
            </RouterLink>
        </div>
    </div>
</template>