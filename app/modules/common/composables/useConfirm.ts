// Одне вікно підтвердження на всю адмінку: BConfirm у layouts/admin.vue
const request = ref<{ message: string; resolve: (ok: boolean) => void } | null>(null)

export function useConfirm() {
    function confirmDelete(message: string): Promise<boolean> {
        request.value?.resolve(false)
        return new Promise(resolve => {
            request.value = { message, resolve }
        })
    }

    function answer(ok: boolean) {
        request.value?.resolve(ok)
        request.value = null
    }

    return { request, confirmDelete, answer }
}
