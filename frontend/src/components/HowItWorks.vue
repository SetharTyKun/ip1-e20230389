<script setup lang="ts">
    import stepOne from "@/assets/icons/step-find.svg"
    import stepTwo from "@/assets/icons/step-desk.svg"
    import stepThree from "@/assets/icons/step-return.svg"

</script>

<template>
    <div class="flex p-4 bg-[#f5f3eb] border border-border gap-6 rounded-lg">
        <!-- left -->
        <div>
            <p class="text-3xl font-semibold mb-2 tracking-tight">Borrow books the way a library should.</p>
            <p class="text-base text-normal-text mb-16">Search online, collect at the desk. Your loans and due dates are always one click away.</p>
            <RouterLink to="/signup" >
                <button class="text-[14px] bg-button text-white border border-[#105aa6] rounded-md shadow-md py-1 px-4 cursor-pointer duration-100 active:scale-97">Register now</button>
            </RouterLink>
        </div>

        <!-- right -->
        <div>
            <!-- step 1 -->
            <div class="flex mb-3 gap-2 items-start">
                <img :src="stepOne" alt="" class="pt-1">
                <div>
                    <p class="font-semibold">Find a book</p>
                    <p class="text-normal-text text-[14px]">Search the catalogue by title or author, and check how many copies are free.</p>
                </div>
            </div>
            
            <!-- step 2 -->
            <div class="flex mb-3 gap-2 items-start">
                <img :src="stepTwo" alt="" class="pt-1">
                <div>
                    <p class="font-semibold">Ask at the desk</p>
                    <p class="text-normal-text text-[14px]">Tell a librarian which book you want. They record the loan and your due date.</p>
                </div>
            </div>

            <!-- step 3 -->
            <div class="flex mb-3 gap-2 items-start">
                <img :src="stepThree" alt="" class="pt-1">
                <div>
                    <p class="font-semibold">Return it in 14 days</p>
                    <p class="text-normal-text text-[14px]">Bring it back to the desk. You can have up to 3 books at once, and overdue books pause new loans.</p>
                </div>
            </div>
        </div>
    </div>
</template>