export interface LeadAttribution {
    utmSource?: string
    utmMedium?: string
    utmCampaign?: string
    utmContent?: string
    entryPath?: string
    pixel?: string
}

const STORAGE_KEY = 'utm'
// Метки текущей вкладки в памяти: без согласия ничего не пишем в браузер, но заявка их получает.
let landingMemory: LeadAttribution = {}

export function rememberLanding(landing: LeadAttribution): void {
    landingMemory = landing
}
const QUERY_KEYS = {
    utmSource: 'utm_source',
    utmMedium: 'utm_medium',
    utmCampaign: 'utm_campaign',
    utmContent: 'utm_content',
    pixel: 'pixel',
} as const

export function landingAttribution(
    query: Record<string, unknown>,
    path: string,
): LeadAttribution {
    const attribution: LeadAttribution = { entryPath: path.slice(0, 255) }

    for (const [field, key] of Object.entries(QUERY_KEYS) as [keyof typeof QUERY_KEYS, string][]) {
        const value = query[key]
        if (typeof value !== 'string') continue

        const label = value.trim()
        if (label && !/[\p{Cc}]/u.test(label)) attribution[field] = label.slice(0, 100)
    }

    return attribution
}

export function saveAttribution(landing: LeadAttribution | null): void {
    try {
        if (!landing) {
            sessionStorage.removeItem(STORAGE_KEY)
            sessionStorage.removeItem('pixel')
            return
        }

        const { entryPath, ...campaign } = landing
        const previous = getAttribution()
        const attribution = Object.keys(campaign).length
            ? landing
            : { entryPath, ...previous }

        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution))
    } catch {
        // Форма працює і без доступу до сховища браузера.
    }
}

export function getAttribution(): LeadAttribution {
    if (!import.meta.client) return {}

    try {
        const stored: LeadAttribution | null = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')
        return stored ?? landingMemory
    } catch {
        return landingMemory
    }
}
