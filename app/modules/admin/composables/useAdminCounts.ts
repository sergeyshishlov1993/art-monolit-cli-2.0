import { useCategoryApi } from '~/modules/category/CategoryApi'
import { useProductApi } from '~/modules/product/ProductApi'
import { usePortfolioApi } from '~/modules/portfolio/PortfolioApi'
import { useLeadApi } from '~/modules/lead/LeadApi'
import { useHeroApi } from '~/modules/hero/HeroApi'

type Counts = {
    categories: number
    products: number
    portfolios: number
    leads: number
    heroSlides: number
}

// Лічильники мають власний стан: через stores запит з limit=1 затирав відкритий список
export function useAdminCounts() {
    const counts = useState<Partial<Counts>>('admin-counts', () => ({}))

    const requests: Record<keyof Counts, () => Promise<number>> = {
        categories: async () => (await useCategoryApi().getAll(true)).length,
        products: async () => (await useProductApi().getAll({ all: true, limit: 1 })).total,
        portfolios: async () => (await usePortfolioApi().getAll({ all: true, limit: 1 })).total,
        leads: async () => (await useLeadApi().findAll({ limit: 1 })).total,
        heroSlides: async () => (await useHeroApi().getAll({ all: true })).length,
    }

    async function fetchCounts(): Promise<void> {
        const keys = Object.keys(requests) as (keyof Counts)[]
        const results = await Promise.allSettled(keys.map(key => requests[key]()))
        results.forEach((result, index) => {
            if (result.status === 'fulfilled') counts.value[keys[index]!] = result.value
        })
    }

    return { counts, fetchCounts }
}
