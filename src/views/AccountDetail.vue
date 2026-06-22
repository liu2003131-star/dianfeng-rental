<script setup>
import { ref, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import AccountCard from '@/components/AccountCard.vue'
import { accounts } from '@/data/accounts.js'
import { games, rankColors } from '@/data/games.js'

const route = useRoute()
const accountId = computed(() => Number(route.params.id))

const account = computed(() =>
  accounts.find(a => a.id === accountId.value)
)

const game = computed(() =>
  account.value ? games.find(g => g.id === account.value.gameId) : null
)

const rankColorClass = computed(() =>
  account.value ? (rankColors[account.value.rank] || 'from-gray-600 to-gray-500') : ''
)

const relatedAccounts = computed(() =>
  account.value
    ? accounts.filter(a => a.gameId === account.value.gameId && a.id !== account.value.id).slice(0, 4)
    : []
)

const selectedDuration = ref('daily')
const durations = {
  hourly: { label: '时租', unit: '/小时' },
  daily: { label: '日租', unit: '/天' },
  weekly: { label: '周租', unit: '/周' },
}

const showRentModal = ref(false)
</script>

<template>
  <div class="pt-20 md:pt-24 pb-16">
    <!-- Not Found -->
    <div v-if="!account" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div class="text-6xl mb-4">😢</div>
      <h1 class="text-2xl font-bold text-white mb-2">账号未找到</h1>
      <p class="text-dark-400 mb-6">该账号可能已下架或不存在</p>
      <RouterLink to="/accounts" class="btn-primary">返回账号列表</RouterLink>
    </div>

    <!-- Account Detail -->
    <template v-else>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-sm mb-6 text-dark-400">
          <RouterLink to="/" class="hover:text-white transition-colors">首页</RouterLink>
          <span>/</span>
          <RouterLink to="/accounts" class="hover:text-white transition-colors">账号列表</RouterLink>
          <span>/</span>
          <span class="text-white">{{ account.title }}</span>
        </nav>

        <div class="grid lg:grid-cols-3 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Image Gallery -->
            <div class="glass-strong overflow-hidden">
              <div class="aspect-[16/9] bg-cover bg-center"
                   :style="{ backgroundImage: `url(${account.images[0]})` }" />
            </div>

            <!-- Account Info -->
            <div class="glass-strong p-6 md:p-8 space-y-6">
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div class="flex items-center gap-3 mb-2">
                    <span class="text-3xl">{{ game?.icon }}</span>
                    <h1 class="text-2xl font-black text-white">{{ account.title }}</h1>
                  </div>
                  <div class="flex flex-wrap items-center gap-3">
                    <span class="tag-blue">{{ game?.name }}</span>
                    <span
                      class="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-white"
                      :class="`bg-gradient-to-r ${rankColorClass}`"
                    >
                      {{ account.rank }}
                    </span>
                    <span class="text-dark-400 text-sm">{{ account.server }}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <span class="text-yellow-400 text-lg">★</span>
                  <span class="text-white font-bold text-lg">{{ account.rating }}</span>
                  <span class="text-dark-400">({{ account.rentCount }} 次租赁)</span>
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div class="text-center p-4 rounded-xl bg-dark-800/50">
                  <div class="text-xs text-dark-400 mb-1">段位</div>
                  <div class="text-white font-bold">{{ account.rank }}</div>
                </div>
                <div class="text-center p-4 rounded-xl bg-dark-800/50">
                  <div class="text-xs text-dark-400 mb-1">等级</div>
                  <div class="text-white font-bold">Lv.{{ account.level }}</div>
                </div>
                <div class="text-center p-4 rounded-xl bg-dark-800/50">
                  <div class="text-xs text-dark-400 mb-1">皮肤数</div>
                  <div class="text-white font-bold">{{ account.skins || account.agents || '-' }}</div>
                </div>
                <div class="text-center p-4 rounded-xl bg-dark-800/50">
                  <div class="text-xs text-dark-400 mb-1">英雄/角色</div>
                  <div class="text-white font-bold">{{ account.champions || account.agents || '-' }}</div>
                </div>
              </div>

              <!-- Description -->
              <div>
                <h3 class="text-white font-semibold mb-3">账号描述</h3>
                <p class="text-dark-300 text-sm leading-relaxed">{{ account.description }}</p>
              </div>

              <!-- Skins List -->
              <div v-if="account.skinsList?.length">
                <h3 class="text-white font-semibold mb-3">热门皮肤 / 饰品</h3>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="skin in account.skinsList"
                    :key="skin"
                    class="px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm"
                  >
                    {{ skin }}
                  </span>
                </div>
              </div>

              <!-- Owner Info -->
              <div class="flex items-center gap-4 p-4 rounded-xl bg-dark-800/50">
                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center
                         text-white font-bold text-sm">
                  {{ account.owner.name[0] }}
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-2">
                    <span class="text-white font-medium text-sm">{{ account.owner.name }}</span>
                    <span v-if="account.owner.verified" class="tag-green !text-xs">✓ 已认证</span>
                  </div>
                  <div class="text-dark-400 text-xs">{{ account.owner.responseTime }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Pricing Card -->
            <div class="glass-strong p-6 sticky top-24 space-y-5">
              <div class="text-center">
                <div class="text-3xl font-black text-white">
                  ¥{{ account.price[durations[selectedDuration].label === '时租' ? 'hourly' : durations[selectedDuration].label === '日租' ? 'daily' : 'weekly'] }}
                </div>
                <div class="text-dark-400 text-sm">{{ durations[selectedDuration].unit }}</div>
              </div>

              <!-- Duration Selector -->
              <div class="grid grid-cols-3 gap-2">
                <button
                  v-for="(dur, key) in durations"
                  :key="key"
                  @click="selectedDuration = key"
                  class="py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200 border"
                  :class="selectedDuration === key
                    ? 'bg-primary-500/15 text-primary-300 border-primary-500/40'
                    : 'bg-dark-800/50 text-dark-300 border-dark-600/30 hover:border-dark-500/50'"
                >
                  <div>{{ dur.label }}</div>
                  <div class="text-xs opacity-70">¥{{ key === 'hourly' ? account.price.hourly : key === 'daily' ? account.price.daily : account.price.weekly }}</div>
                </button>
              </div>

              <button
                class="w-full py-3.5 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold rounded-xl
                       hover:from-primary-500 hover:to-accent-500 transition-all duration-300 transform hover:scale-[1.02]
                       shadow-lg shadow-primary-500/20"
                @click="showRentModal = true"
              >
                立即租用
              </button>

              <div class="space-y-2 text-xs text-dark-400">
                <div class="flex items-center gap-2">
                  <span class="text-green-400">✓</span> 实名认证保障
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-green-400">✓</span> 押金担保交易
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-green-400">✓</span> 7×24小时客服支持
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Accounts -->
        <section v-if="relatedAccounts.length" class="mt-16">
          <h2 class="text-2xl font-bold text-white mb-6">同游戏其他账号</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <AccountCard v-for="acc in relatedAccounts" :key="acc.id" :account="acc" />
          </div>
        </section>
      </div>

      <!-- Rent Modal -->
      <Teleport to="body">
        <transition name="fade">
          <div v-if="showRentModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4"
               @click.self="showRentModal = false">
            <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div class="relative glass-strong p-8 max-w-md w-full animate-slide-up">
              <button
                @click="showRentModal = false"
                class="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-dark-400
                       hover:text-white hover:bg-white/5 transition-colors"
              >
                ✕
              </button>
              <div class="text-center mb-6">
                <div class="text-2xl mb-2">🎮</div>
                <h3 class="text-xl font-bold text-white mb-1">确认租用</h3>
                <p class="text-dark-400 text-sm">{{ account.title }}</p>
              </div>

              <div class="space-y-3 mb-6 p-4 rounded-xl bg-dark-800/50">
                <div class="flex justify-between text-sm">
                  <span class="text-dark-400">游戏</span>
                  <span class="text-white">{{ game?.name }}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-dark-400">段位</span>
                  <span class="text-white">{{ account.rank }}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-dark-400">时长</span>
                  <span class="text-white">{{ durations[selectedDuration].label }}</span>
                </div>
                <div class="flex justify-between text-sm pt-2 border-t border-dark-700/30">
                  <span class="text-dark-400">金额</span>
                  <span class="text-white font-bold text-lg">
                    ¥{{ selectedDuration === 'hourly' ? account.price.hourly : selectedDuration === 'daily' ? account.price.daily : account.price.weekly }}
                  </span>
                </div>
              </div>

              <button
                class="w-full btn-primary"
                @click="showRentModal = false"
              >
                确认下单
              </button>
              <p class="text-dark-500 text-xs text-center mt-3">
                此为演示原型，实际支付功能将在正式版上线
              </p>
            </div>
          </div>
        </transition>
      </Teleport>
    </template>
  </div>
</template>
