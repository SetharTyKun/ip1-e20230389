import { defineStore } from "pinia";
import { ref } from "vue"

export const useBookmarksStore = defineStore('bookmark', () => {
    const bookmarks = ref<number[]>([])

    function isBookmarked(id: number) {
        return bookmarks.value.includes(id)
    }

    function toggle(id: number) {
        if (isBookmarked(id)) {
            bookmarks.value = bookmarks.value.filter((b) => b !== id)
        } else {
            bookmarks.value = [...bookmarks.value, id]
        }
    }

    

    return { bookmarks, isBookmarked, toggle }
})