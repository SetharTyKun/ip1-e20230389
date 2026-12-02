import { defineStore } from "pinia";
import type { Loan } from "@/types/loan"
import { ref } from "vue"
import { getLoans } from "@/services/loanService"

export const useLoanStore = defineStore('loans', () => {
    const loans = ref<Loan[]>([])
    const loading = ref(false)
    const error = ref('')

    async function fetchLoans() {
        loading.value = true
        error.value = ''

        try {
            loans.value = await getLoans()
        } catch {
            error.value = 'Failed to fetch loans'
            console.log(`${error}`)
        } finally {
            loading.value = false
        }
    }

    return { loans, fetchLoans }
})