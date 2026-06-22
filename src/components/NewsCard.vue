<script setup>
import { RouterLink } from 'vue-router'
import { games } from '@/data/games.js'

const props = defineProps({
  news: {
    type: Object,
    required: true
  },
  variant: {
    type: String,
    default: 'default', // 'default' | 'featured' | 'compact'
    validator: (v) => ['default', 'featured', 'compact'].includes(v)
  }
})

function getGameInfo(gameId) {
  return games.find(g => g.id === gameId)
}
</script>

<template>
  <RouterLink
    :to="`/news/${news.id}`"
    class="game-card group block"
    :class="{
      'lg:grid lg:grid-cols-2 lg:gap-0': variant === 'featured',
    }"
  >
    <!-- Image -->
    <div class="relative aspect-[16/10] lg:aspect-auto overflow-hidden"
         :class="{ 'lg:order-2': variant === 'featured' }">
      <div
        class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        :style="{ backgroundImage: `url(${news.cover})` }"
      />
      <div class="absolute inset-0 bg-card-gradient opacity-60" />

      <!-- Category Badge -->
      <div class="absolute top-3 left-3">
        <span
          class="px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
          :class="{
            'bg-red-500/20 text-red-300 border border-red-500/30': news.category === '赛事',
            'bg-blue-500/20 text-blue-300 border border-blue-500/30': news.category === '更新',
            'bg-purple-500/20 text-purple-300 border border-purple-500/30': news.category === '行业',
          }"
        >
          {{ news.category }}
        </span>
      </div>

      <!-- Game tag -->
      <div v-if="news.game && getGameInfo(news.game)" class="absolute top-3 right-3 flex items-center gap-1.5
                    bg-dark-900/70 backdrop-blur-sm rounded-full px-2.5 py-1">
        <span class="text-sm">{{ getGameInfo(news.game).icon }}</span>
        <span class="text-xs text-dark-200">{{ getGameInfo(news.game).shortName }}</span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-4 md:p-5 space-y-3"
         :class="{ 'lg:flex lg:flex-col lg:justify-center': variant === 'featured' }">
      <h3 class="text-white font-semibold leading-tight line-clamp-2 group-hover:text-primary-300 transition-colors"
          :class="variant === 'featured' ? 'text-lg md:text-xl' : 'text-sm'">
        {{ news.title }}
      </h3>

      <p
        v-if="variant !== 'compact'"
        class="text-dark-400 text-sm leading-relaxed line-clamp-2"
        :class="{ 'line-clamp-3': variant === 'featured' }"
      >
        {{ news.excerpt }}
      </p>

      <div class="flex items-center gap-3 text-xs text-dark-500 pt-1">
        <span>{{ news.date }}</span>
        <span class="text-dark-600">·</span>
        <span>{{ news.author }}</span>
        <span class="text-dark-600">·</span>
        <span>{{ (news.views / 1000).toFixed(1) }}k 阅读</span>
      </div>
    </div>
  </RouterLink>
</template>
