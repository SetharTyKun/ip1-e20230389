<script setup lang="ts">
    import { useRoute } from 'vue-router'

    const route = useRoute()
</script>

<template>
    <!-- background -->
    <div class="bg-paper">

        <!-- content -->
        <div class="bg-white mx-auto max-w-5xl p-4 rounded-lg border border-[#d1cbb7]">
            <div class="flex flex-col items-center py-12 text-center">
                <p class="text-7xl font-bold text-button">404</p>
                <h1 class="text-2xl font-semibold text-normal-text mb-8">Page Not Found</h1>
                
                <p class="mb-8 text-normal-text">{{ route.fullPath }} does not exist</p>

                <div class="flex gap-3">
                    <RouterLink to="/" class="rounded-lg bg-button px-4 py-2 text-white hover:bg-[#105aa6]">
                        Back to home
                    </RouterLink>
                </div>
            </div>
        </div>
    </div>
</template>