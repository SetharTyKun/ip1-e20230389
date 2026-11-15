<script setup lang="ts">
    const about = {
        heading: 'About Library Loans',
        intro: 'Library Loans is an online catalogue and loan tracker for a small library. Members search for books and see what they have borrowed. Librarians record every loan and return at the desk.',
    }

    const roles = [
        { name: 'Members', description: 'search the catalogue and see their own loans and due dates.' },
        { name: 'Librarians', description: 'lend books, record returns and manage the catalogue.' },
        { name: 'Admins', description: 'manage staff accounts and review the activity log.' },
    ]
</script>

<template>
    <div class="w-[60%] px-2">
        <p class="text-xl font-semibold mb-2">{{ about.heading }}</p>
        <p class="text-normal-text mb-4 text-[14px]">{{ about.intro }}</p>
        <p v-for="role in roles" :key="role.name" class="text-normal-text text-[14px]">
            <span class="font-bold">{{ role.name }}</span> {{ role.description }}
        </p>
    </div>
</template>