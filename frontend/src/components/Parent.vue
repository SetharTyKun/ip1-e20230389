<script setup lang="ts">
    import { ref } from 'vue'
    import Child from './Child.vue'

    interface Cat {
        id: number
        name: string
        age: number
    }

    const cats = ref<Cat[]>([
        { id: 1, name: 'Juju', age: 1 },
        { id: 2, name: 'Luna', age: 2 },
        { id: 3, name: 'Milo', age: 3 },
        { id: 4, name: 'Oreo', age: 4 },
        { id: 5, name: 'Bella', age: 2 },
        { id: 6, name: 'Simba', age: 5 },
        { id: 7, name: 'Coco', age: 1 },
        { id: 8, name: 'Shadow', age: 6 },
        { id: 9, name: 'Mochi', age: 3 },
        { id: 10, name: 'Pumpkin', age: 7 },
    ])

    const selectedName = ref('')

</script>

<template>
    <Child v-for="cat in cats" :key="cat.id" :cat="cat" @select="selectedName = $event"/>
    <p v-if="selectedName">You have clicked: {{ selectedName }}</p>
    <RouterLink to="/helloworld">
        <button>Go to helloworld</button>
    </RouterLink>
</template>