import { api } from "./api"
import type { Loan } from "@/types/loan"

export async function getLoans(): Promise<Loan[]> {
    const reponse = await api.get<Loan[]>('/loans')
    return reponse.data.map((loan) => ({ ...loan, id: Number(loan.id) }))
}