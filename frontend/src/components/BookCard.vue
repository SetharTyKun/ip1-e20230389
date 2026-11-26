<script setup lang="ts">
    import type { Book } from '@/types/book'

    const props = defineProps<{ book: Book }>()
</script>

<template>
    <div class="relative flex w-32 shrink-0 flex-col gap-2">

        <!--    the tooltip goes above the cover with a 12px gap
                it has two slot: default slot (our cover) and popper slot (template)    -->
        <VTooltip placement="top" :distance="12">

            <!-- default slot: what need to be hovered on -->
            <RouterLink :to="`/books/${book.id}`" class="cursor-pointer hover:brightness-75">
                <!-- if the book has the cover -->
                <img v-if="book.cover_url" :src="book.cover_url" class="h-48 w-32 rounded object-cover ring-4 ring-transparent transition shadow"/>

                <!-- if not -->
                <div v-else class="flex h-48 w-32 items-center justify-center rounded bg-border p-2 text-center text-xs text-normal-text/70 ring-4 ring-transparent transition border">
                    {{ book.title }}
                </div>
            </RouterLink>

            <!-- popper slot: what to show when hovering -->
            <template #popper>
                <div class="max-w-56 px-3 py-2 text-center text-white">
                    <p class="text-sm font-bold">{{ book.title }}</p>
                    <p class="text-xs text-white/80">{{ book.author }}</p>
                    <p class="mt-1 text-xs" :class="book.copies_available > 0 ? 'text-green-300' : 'text-red-300'">
                        {{ book.copies_available > 0 ? `${book.copies_available} of ${book.copies_total} available` : 'All copies out' }}
                    </p>
                </div>
            </template>
        </VTooltip>
    </div>
</template>