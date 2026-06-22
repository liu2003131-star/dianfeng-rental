<script setup>
import { ref, computed } from 'vue'
import NewsCard from '@/components/NewsCard.vue'
import { newsList, newsCategories } from '@/data/news.js'

const activeCategory = ref('全部')

const filteredNews = computed(() => {
  if (activeCategory.value === '全部') return newsList
  return newsList.filter(n => n.category === activeCategory.value)
})
</script>

<template>
  <div class="pt-24 md:pt-28 pb-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Page Header -->
      <div class="mb-10">
        <h1 class="text-3xl md:text-4xl font-black text-white mb-2">电竞资讯</h1>
        <p class="text-dark-400">最新电竞赛事、游戏更新和行业动态</p>
      </div>

      <!-- Category Tabs -->
      <div class="flex flex-wrap gap-2 mb-8">
        <button
          v-for="cat in newsCategories"
          :key="cat"
          @click="activeCategory = cat"
          class="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border"
          :class="activeCategory === cat
            ? 'bg-primary-500/15 text-primary-300 border-primary-500/40'
            : 'bg-dark-800/50 text-dark-300 border-dark-600/30 hover:border-dark-500/50 hover:text-white'"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Featured Section -->
      <div class="mb-10">
        <NewsCard
          v-if="filteredNews.length > 0"
          :news="filteredNews[0]"
          variant="featured"
        />
      </div>

      <!-- News Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <NewsCard
          v-for="item in filteredNews.slice(1)"
          :key="item.id"
          :news="item"
          variant="default"
        />
      </div>

      <!-- Empty -->
      <div v-if="filteredNews.length === 0" class="text-center py-20">
        <div class="text-6xl mb-4">📰</div>
        <p class="text-dark-400">暂无此类资讯</p>
      </div>
    </div>
  </div>
</template>
