<script setup lang="ts">

</script>

<template>
    <!-- background -->
    <div class="bg-paper">

        <!-- content -->
        <div class="bg-white mx-auto max-w-5xl rounded-lg border border-[#d1cbb7] flex">
            <!-- left -->
            <div class="bg-card flex-3 rounded-tl-lg rounded-bl-lg">
                
            </div>

            <!-- right -->
            <div class="bg-white flex-2 rounded-tr-lg rounded-br-lg">
                <form @submit.prevent="" class="flex flex-col p-10">
                    <p class="text-2xl font-bold">Log in</p>
                    <p class="text-sm text-normal-text mb-14">Sign in to your Library Loans account.</p>

                    <label for="email">Email</label>
                    <input type="email" name="email" id="email" class="px-2 py-1 border-gray-500 border rounded-lg focus:border-blue-500 focus:outline-none w-full mb-4">

                    <label for="password">Password</label>
                    <input type="password" name="password" id="password" class="px-2 py-1 border-gray-500 border rounded-lg focus:border-blue-500 focus:outline-none w-full mb-2">

                    <div class="flex gap-2 mb-12">
                        <input type="checkbox" class="cursor-pointer">
                        <p>Remember</p>
                    </div>

                    <button type="submit" class="mx-auto w-full cursor-pointer bg-button text-white rounded-lg py-1 mb-6">Login</button>

                    <p class="mx-auto">Don't have an account? <RouterLink to="/signup" class="text-button hover:underline">Sign up</RouterLink></p>
                </form>
            </div>
        </div>
    </div>
</template>