import { ref } from "vue";
import { defineStore } from "pinia";
import type { Book } from '@/types/book'
import { getBooks, getBookById } from '@/services/bookService'

export const useBooksStore = defineStore('books', () => {
    const books = ref<Book[]>([])
    const book = ref<Book>()
    const error = ref('')
    const loading = ref(false)

    async function fetchBooks() {
        loading.value = true
        error.value = ''
        
        try {
            books.value = await getBooks()
        } catch {
            error.value = 'Could not load books.'
            console.log(`Failed to fetch books: ${error}`)
        } finally {
            loading.value = false
        }
    }

    async function fetchBookById(id: number) {
        loading.value = true
        error.value = ''
        book.value = undefined

        try {
            book.value = await getBookById(id)
        } catch {
            error.value = `Could not find the book with id ${id}`
            console.log(`Error: Could not find the book with id ${id}`)
        } finally {
            loading.value = false
        }
    }

    return { books, book, loading, error, fetchBooks, fetchBookById }
})