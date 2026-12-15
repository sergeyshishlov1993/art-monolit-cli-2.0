import { onUnmounted, ref, watch } from 'vue'

// Як у CRM: заглушка вмикається одразу, а гасне не раніше ніж через minMs — швидка відповідь не блимає
export function useSmoothLoading(source: () => boolean, minMs = 350) {
    const shown = ref(source())
    let startedAt = Date.now()
    let timer: ReturnType<typeof setTimeout> | undefined

    watch(source, (on) => {
        clearTimeout(timer)
        if (on) {
            if (!shown.value) startedAt = Date.now()
            shown.value = true
            return
        }
        timer = setTimeout(() => (shown.value = false), Math.max(0, minMs - (Date.now() - startedAt)))
    })
    onUnmounted(() => clearTimeout(timer))

    return shown
}
