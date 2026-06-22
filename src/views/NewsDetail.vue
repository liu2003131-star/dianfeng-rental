<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import NewsCard from '@/components/NewsCard.vue'
import { newsList } from '@/data/news.js'
import { games } from '@/data/games.js'

const route = useRoute()
const newsId = computed(() => Number(route.params.id))

const news = computed(() =>
  newsList.find(n => n.id === newsId.value)
)

const relatedNews = computed(() =>
  news.value
    ? newsList.filter(n => n.id !== news.value.id && (n.category === news.value.category || n.game === news.value.game)).slice(0, 3)
    : []
)

function getGameInfo(gameId) {
  return games.find(g => g.id === gameId)
}
</script>

<template>
  <div class="pt-24 md:pt-28 pb-16">
    <!-- Not Found -->
    <div v-if="!news" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div class="text-6xl mb-4">📰</div>
      <h1 class="text-2xl font-bold text-white mb-2">资讯未找到</h1>
      <RouterLink to="/news" class="btn-primary mt-4 inline-block">返回资讯列表</RouterLink>
    </div>

    <template v-else>
      <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-sm mb-8 text-dark-400">
          <RouterLink to="/" class="hover:text-white transition-colors">首页</RouterLink>
          <span>/</span>
          <RouterLink to="/news" class="hover:text-white transition-colors">电竞资讯</RouterLink>
          <span>/</span>
          <span class="text-white line-clamp-1">{{ news.title }}</span>
        </nav>

        <!-- Header -->
        <header class="mb-8">
          <div class="flex flex-wrap items-center gap-3 mb-4">
            <span
              class="px-3 py-1 rounded-full text-xs font-medium"
              :class="{
                'bg-red-500/20 text-red-300 border border-red-500/30': news.category === '赛事',
                'bg-blue-500/20 text-blue-300 border border-blue-500/30': news.category === '更新',
                'bg-purple-500/20 text-purple-300 border border-purple-500/30': news.category === '行业',
              }"
            >
              {{ news.category }}
            </span>
            <span
              v-if="news.game && getGameInfo(news.game)"
              class="flex items-center gap-1 px-2.5 py-1 rounded-full bg-dark-800/80 text-xs text-dark-300 border border-dark-600/30"
            >
              {{ getGameInfo(news.game).icon }} {{ getGameInfo(news.game).name }}
            </span>
          </div>

          <h1 class="text-3xl md:text-4xl font-black text-white leading-tight mb-4">{{ news.title }}</h1>

          <div class="flex flex-wrap items-center gap-4 text-sm text-dark-400">
            <span>{{ news.author }}</span>
            <span class="text-dark-600">·</span>
            <span>{{ news.date }}</span>
            <span class="text-dark-600">·</span>
            <span>{{ (news.views / 1000).toFixed(1) }}k 阅读</span>
          </div>
        </header>

        <!-- Cover Image -->
        <div class="aspect-[21/9] rounded-2xl overflow-hidden mb-10 bg-dark-800">
          <div
            class="w-full h-full bg-cover bg-center"
            :style="{ backgroundImage: `url(${news.cover})` }"
          />
        </div>

        <!-- Content -->
        <div class="prose prose-invert max-w-none">
          <div
            v-for="(paragraph, i) in news.content.split('\n').filter(Boolean)"
            :key="i"
            class="text-dark-200 leading-relaxed mb-4 text-base"
            :class="{ 'text-2xl font-medium text-white leading-snug': i === 0 && paragraph.length < 100 }"
          >
            {{ paragraph }}
          </div>
        </div>

        <!-- Tags -->
        <div class="flex flex-wrap gap-2 mt-10 pt-6 border-t border-dark-700/30">
          <span
            v-for="tag in news.tags"
            :key="tag"
            class="px-3 py-1.5 rounded-lg bg-dark-800 text-dark-300 text-sm border border-dark-600/30"
          >
            #{{ tag }}
          </span>
        </div>

        <!-- Related News -->
        <section v-if="relatedNews.length" class="mt-16">
          <h2 class="text-2xl font-bold text-white mb-6">相关资讯</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <NewsCard v-for="item in relatedNews" :key="item.id" :news="item" variant="default" />
          </div>
        </section>
      </article>
    </template>
  </div>
</template>
