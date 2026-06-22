<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import HeroBanner from '@/components/HeroBanner.vue'
import AccountCard from '@/components/AccountCard.vue'
import NewsCard from '@/components/NewsCard.vue'
import { accounts } from '@/data/accounts.js'
import { newsList } from '@/data/news.js'
import { games } from '@/data/games.js'

const featuredAccounts = computed(() =>
  accounts.filter(a => a.featured).slice(0, 4)
)

const hotAccounts = computed(() =>
  accounts.filter(a => a.hot && !a.featured).slice(0, 4)
)

const latestNews = computed(() =>
  newsList.slice(0, 3)
)

const featuredNews = computed(() =>
  newsList.filter(n => n.featured).slice(0, 1)
)
</script>

<template>
  <div>
    <!-- Hero -->
    <HeroBanner />

    <!-- Trust badges -->
    <section class="relative -mt-10 pb-8">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="glass-strong p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="text-center">
            <div class="w-12 h-12 mx-auto mb-3 bg-emerald-500/10 rounded-xl flex items-center justify-center text-2xl">🛡️</div>
            <div class="text-white font-semibold text-sm mb-1">账号安全保障</div>
            <div class="text-dark-400 text-xs">实名认证 + 押金担保</div>
          </div>
          <div class="text-center">
            <div class="w-12 h-12 mx-auto mb-3 bg-blue-500/10 rounded-xl flex items-center justify-center text-2xl">⚡</div>
            <div class="text-white font-semibold text-sm mb-1">极速上号体验</div>
            <div class="text-dark-400 text-xs">下单后秒发账号信息</div>
          </div>
          <div class="text-center">
            <div class="w-12 h-12 mx-auto mb-3 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl">💎</div>
            <div class="text-white font-semibold text-sm mb-1">海量高端账号</div>
            <div class="text-dark-400 text-xs">覆盖8+热门游戏</div>
          </div>
          <div class="text-center">
            <div class="w-12 h-12 mx-auto mb-3 bg-orange-500/10 rounded-xl flex items-center justify-center text-2xl">🎮</div>
            <div class="text-white font-semibold text-sm mb-1">7×24小时客服</div>
            <div class="text-dark-400 text-xs">随时为您解决问题</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Games -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="section-title">热门游戏</h2>
        <p class="section-subtitle">覆盖当下最火的竞技游戏，选择你喜欢的游戏开始租号体验</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <RouterLink
            v-for="game in games.filter(g => g.popular)"
            :key="game.id"
            :to="`/accounts?game=${game.id}`"
            class="glass p-5 text-center group hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{{ game.icon }}</div>
            <div class="text-white font-semibold text-sm mb-1">{{ game.name }}</div>
            <div class="text-dark-400 text-xs">{{ game.category }}</div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured Accounts -->
    <section class="py-16 bg-dark-900/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between mb-10">
          <div>
            <h2 class="section-title text-left">精选账号</h2>
            <p class="text-dark-400 text-sm mt-2">精心挑选的高品质账号，品质有保障</p>
          </div>
          <RouterLink to="/accounts" class="hidden sm:flex items-center gap-1 text-primary-400 text-sm font-medium
                                              hover:text-primary-300 transition-colors">
            查看全部
            <span class="text-lg leading-none">→</span>
          </RouterLink>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AccountCard v-for="account in featuredAccounts" :key="account.id" :account="account" />
        </div>
      </div>
    </section>

    <!-- Hot Accounts -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between mb-10">
          <div>
            <h2 class="section-title text-left">热门租赁</h2>
            <p class="text-dark-400 text-sm mt-2">玩家正在疯抢的热门账号</p>
          </div>
          <RouterLink to="/accounts?sort=popular" class="hidden sm:flex items-center gap-1 text-primary-400 text-sm font-medium
                                                         hover:text-primary-300 transition-colors">
            查看全部
            <span class="text-lg leading-none">→</span>
          </RouterLink>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AccountCard v-for="account in hotAccounts" :key="account.id" :account="account" />
        </div>
      </div>
    </section>

    <!-- News Section -->
    <section class="py-16 bg-dark-900/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between mb-10">
          <div>
            <h2 class="section-title text-left">电竞资讯</h2>
            <p class="text-dark-400 text-sm mt-2">最新电竞赛事、游戏更新和行业动态</p>
          </div>
          <RouterLink to="/news" class="hidden sm:flex items-center gap-1 text-primary-400 text-sm font-medium
                                        hover:text-primary-300 transition-colors">
            更多资讯
            <span class="text-lg leading-none">→</span>
          </RouterLink>
        </div>

        <div class="grid lg:grid-cols-3 gap-5 mb-5">
          <!-- Featured news (spans 2) -->
          <div v-if="featuredNews.length" class="lg:col-span-2">
            <NewsCard :news="featuredNews[0]" variant="featured" />
          </div>
          <!-- Side news -->
          <div class="space-y-4">
            <NewsCard v-for="item in latestNews.slice(0, 2)" :key="item.id" :news="item" variant="compact" />
            <RouterLink
              to="/news"
              class="block text-center py-3 rounded-xl border border-dark-600/30 text-dark-400 text-sm
                     hover:text-white hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-200"
            >
              查看更多资讯 →
            </RouterLink>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <NewsCard v-for="item in latestNews" :key="item.id" :news="item" variant="compact" />
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-primary-900/30 via-accent-900/20 to-primary-900/30" />
      <div class="absolute inset-0 bg-hero-pattern opacity-50" />
      <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-4">
          准备好体验<span class="text-gradient">高端账号</span>了吗？
        </h2>
        <p class="text-dark-300 text-lg mb-8 max-w-lg mx-auto">
          加入超过 10,000 名玩家的行列，即刻开始你的游戏账号租赁之旅
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <RouterLink to="/accounts" class="btn-primary text-lg !py-4 !px-10">
            浏览账号列表 →
          </RouterLink>
          <RouterLink to="/about" class="btn-outline text-lg !py-4 !px-10">
            了解我们
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
