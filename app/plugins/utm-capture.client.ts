import { landingAttribution, rememberLanding, saveAttribution } from '~/modules/common/composables/useUtm'

export default defineNuxtPlugin(() => {
    const route = useRoute()
    const { consent } = useCookieConsent()
    // До згоди вхідна адреса доступна лише в пам’яті поточної вкладки.
    const landing = landingAttribution(route.query, route.path)
    rememberLanding(landing)

    watch(consent, (value) => {
        saveAttribution(value === 'granted' ? landing : null)
    }, { immediate: true })
})
