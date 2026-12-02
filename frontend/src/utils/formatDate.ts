const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatDate(iso: string) {
    const date = new Date(iso)
    return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}