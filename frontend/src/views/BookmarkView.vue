<script setup lang="ts">
    import BookCard from '@/components/BookCard.vue'
    import StatusBadge from '@/components/StatusBadge.vue'
    import EmptyState from '@/components/EmptyState.vue'

    const book = {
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
        }

</script>

<template>
    <div class="p-10">
        <BookCard :book="book"/>
        <StatusBadge status="OVERDUE" label="3 days overdue" />
        <StatusBadge status="ACTIVE" label="Due in 7 days" />
        <StatusBadge status="RETURNED"/>
        <EmptyState title="No books found" message="Try another title or author."/>
    </div>
    
</template>