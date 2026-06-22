<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { games, rankColors } from '@/data/games.js'

const props = defineProps({
  account: {
    type: Object,
    required: true
  }
})

const game = computed(() => games.find(g => g.id === props.account.gameId))

const rankColorClass = computed(() => {
  return rankColors[props.account.rank] || 'from-gray-600 to-gray-500'
})
</script>

<template>
  <RouterLink :to="`/account/${account.id}`" class="game-card glow-border group block">
    <!-- Image Section -->
    <div class="relative aspect-[16/10] overflow-hidden">
      <div
        class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        :style="{ backgroundImage: `url(${account.images[0]})` }"
      />
      <div class="absolute inset-0 bg-card-gradient" />

      <!-- Game Icon & Name -->
      <div class="absolute top-3 left-3 flex items-center gap-2">
        <span class="w-8 h-8 bg-dark-900/80 backdrop-blur-sm rounded-lg flex items-center justify-center text-lg">
          {{ game?.icon || '🎮' }}
        </span>
        <span class="text-white text-sm font-medium bg-dark-900/60 backdrop-blur-sm px-2 py-1 rounded-lg">
          {{ game?.name }}
        </span>
      </div>

      <!-- Hot badge -->
      <div v-if="account.hot" class="absolute top-3 right-3">
        <span class="tag-orange flex items-center gap-1 !bg-dark-900/70 backdrop-blur-sm">
          🔥 热门
        </span>
      </div>

      <!-- Rank Badge -->
      <div class="absolute bottom-3 left-3">
        <span
          class="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-white bg-dark-900/70 backdrop-blur-sm border border-white/10"
          :class="`bg-gradient-to-r ${rankColorClass}`"
        >
          {{ account.rank }}
        </span>
      </div>

      <!-- Price -->
      <div class="absolute bottom-3 right-3 text-right">
        <div class="text-white font-black text-xl leading-none">¥{{ account.price.daily }}</div>
        <div class="text-dark-300 text-xs">/ 天</div>
      </div>
    </div>

    <!-- Info Section -->
    <div class="p-4 space-y-3">
      <h3 class="text-white font-semibold text-sm leading-tight line-clamp-1 group-hover:text-primary-300 transition-colors">
        {{ account.title }}
      </h3>

      <div class="flex items-center gap-4 text-xs text-dark-400">
        <span>{{ account.server }}</span>
        <span class="text-dark-600">|</span>
        <span>{{ account.skins || account.agents || 0 }} 皮肤</span>
        <span class="text-dark-600">|</span>
        <span>Lv.{{ account.level }}</span>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <span
          v-for="tag in account.tags.slice(0, 3)"
          :key="tag"
          class="tag-blue text-xs !px-2 !py-0.5"
        >
          {{ tag }}
        </span>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-dark-700/30">
        <div class="flex items-center gap-1 text-sm">
          <span class="text-yellow-400">★</span>
          <span class="text-white font-semibold">{{ account.rating }}</span>
          <span class="text-dark-500 text-xs">({{ account.rentCount }}次)</span>
        </div>
        <span class="text-primary-400 text-xs font-medium group-hover:translate-x-1 transition-transform duration-200">
          查看详情 →
        </span>
      </div>
    </div>
  </RouterLink>
</template>
