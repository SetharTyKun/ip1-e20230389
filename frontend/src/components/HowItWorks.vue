<script setup lang="ts">

</script>

<template>
    <div class="flex p-4 bg-[#f5f3eb] border border-border gap-4">
        <!-- left -->
        <div>
            <p class="text-3xl font-semibold mb-2">Borrow books the way a library should.</p>
            <p class="text-md text-normal-text mb-3">Search online, collect at the desk. Your loans and due dates are always one click away.</p>
            <button class="text-base bg-button text-white border border-[#105aa6] rounded-md shadow-md py-1 px-3 cursor-pointer duration-100 active:scale-97">Register now</button>
        </div>

        <!-- right -->
        <div>
            <!-- step 1 -->
            <div class="mb-3">
                <div></div>
                <p class="font-semibold">Find a book</p>
                <p class="text-normal-text text-[14px]">Search the catalogue by title or author, and check how many copies are free.</p>
            </div>
            
            <!-- step 2 -->
            <div class="mb-3">
                <div></div>
                <p class="font-semibold">Ask at the desk</p>
                <p class="text-normal-text text-[14px]">Tell a librarian which book you want. They record the loan and your due date.</p>
            </div>

            <!-- step 3 -->
            <div>
                <div></div>
                <p>Return it in 14 days</p>
                <p class="text-normal-text text-[14px]">Bring it back to the desk. You can have up to 3 books at once, and overdue books pause new loans.</p>
            </div>
        </div>
    </div>
</template>