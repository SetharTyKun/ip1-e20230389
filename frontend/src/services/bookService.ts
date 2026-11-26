import { api } from "./api"
import type { Book } from "@/types/book"

export async function getBooks(): Promise<Book[]> {
    const response = await api.get<Book[]>('/books')
    return response.data.map((b) => ({ ...b, id: Number(b.id) }))
}

export async function getBookById(id: number): Promise<Book> {
    const response = await api.get<Book>(`/books/${id}`)
    return { ...response.data, id: Number(response.data.id) }
}



/* 
    Response shape (Object):
    {
        data: [],
        status: 200,
        statusText: 'OK',
        headers: { 'content-type': 'application/json; charset=utf-8', ... },
        config: { url: '/books', method: 'get', baseURL: 'http://localhost:3001', ... },
        request: XMLHttpRequest { ... }
    }
*/