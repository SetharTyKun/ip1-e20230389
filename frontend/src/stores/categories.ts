import { defineStore } from "pinia";
import type { Category } from "@/types/category"
import { ref } from "vue"
import { getCategories } from "@/services/categoryService"

export const useCategoryStore = defineStore('categories', () => {
    const categories = ref<Category[]>([])
    const loading = ref(false)
    const error = ref('')

    async function fetchCategories() {
        loading.value = true
        error.value = ''

        try {
            categories.value = await getCategories()
        } catch {
            error.value = 'Could not load categories'
            console.log(`Failed to fetch categories: ${error}`)
        } finally {
            loading.value = false
        }
    }

    


    return { categories, fetchCategories }
})