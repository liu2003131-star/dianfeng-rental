<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AccountCard from '@/components/AccountCard.vue'
import FilterBar from '@/components/FilterBar.vue'
import { accounts } from '@/data/accounts.js'

const route = useRoute()
const router = useRouter()

// Filters state — synced with URL query params
const filters = ref({
  game: route.query.game || '',
  rank: route.query.rank || '',
  search: route.query.search || '',
  sort: route.query.sort || 'default',
})

// Sync filters to URL
watch(filters, (val) => {
  const query = {}
  if (val.game) query.game = val.game
  if (val.rank) query.rank = val.rank
  if (val.search) query.search = val.search
  if (val.sort && val.sort !== 'default') query.sort = val.sort
  router.replace({ query: Object.keys(query).length ? query : undefined })
}, { deep: true })

// Filtered and sorted accounts
const filteredAccounts = computed(() => {
  let result = [...accounts]

  // Filter by game
  if (filters.value.game) {
    result = result.filter(a => a.gameId === filters.value.game)
  }

  // Filter by rank (text match)
  if (filters.value.rank) {
    result = result.filter(a => a.rank === filters.value.rank)
  }

  // Search
  if (filters.value.search) {
    const q = filters.value.search.toLowerCase()
    result = result.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.server.toLowerCase().includes(q) ||
      a.rank.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q)
    )
  }

  // Sort
  switch (filters.value.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price.daily - b.price.daily)
      break
    case 'price-desc':
      result.sort((a, b) => b.price.daily - a.price.daily)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'popular':
      result.sort((a, b) => b.rentCount - a.rentCount)
      break
    default:
      // Default: featured first, then by rating
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating)
  }

  return result
})
</script>

<template>
  <div class="pt-24 md:pt-28 pb-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Page Header -->
      <div class="mb-8">
        <h1 class="text-3xl md:text-4xl font-black text-white mb-2">账号列表</h1>
        <p class="text-dark-400">
          共 <span class="text-white font-semibold">{{ filteredAccounts.length }}</span> 个账号可供租赁
        </p>
      </div>

      <div class="grid lg:grid-cols-4 gap-6">
        <!-- Sidebar Filter -->
        <div class="lg:col-span-1">
          <FilterBar v-model="filters" />
        </div>

        <!-- Account Grid -->
        <div class="lg:col-span-3">
          <!-- Empty State -->
          <div v-if="filteredAccounts.length === 0" class="text-center py-20">
            <div class="text-6xl mb-4">🔍</div>
            <h3 class="text-xl font-bold text-white mb-2">没有找到匹配的账号</h3>
            <p class="text-dark-400 mb-6">尝试调整筛选条件或搜索关键词</p>
            <button
              @click="filters = { game: '', rank: '', search: '', sort: 'default' }"
              class="btn-outline"
            >
              清除所有筛选
            </button>
          </div>

          <!-- Results -->
          <div v-else class="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            <AccountCard v-for="account in filteredAccounts" :key="account.id" :account="account" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
