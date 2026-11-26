import type { Category } from "@/types/category"
import { api } from "./api"

export async function getCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>('/categories')
    return response.data.map((c) => ({ ...c, id: Number(c.id) }))
}