<script setup>
import { games, ranks } from '@/data/games.js'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

function updateFilter(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>

<template>
  <div class="glass-strong p-4 md:p-6 space-y-5">
    <!-- Search -->
    <div class="relative">
      <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        placeholder="搜索游戏、段位、服务器..."
        :value="modelValue.search"
        @input="updateFilter('search', $event.target.value)"
        class="w-full pl-12 pr-4 py-3 bg-dark-800 border border-dark-600/50 rounded-xl text-white text-sm
               placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/10
               transition-all duration-200"
      />
    </div>

    <!-- Game Filter -->
    <div>
      <label class="block text-sm font-medium text-dark-300 mb-2.5">选择游戏</label>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="game in games"
          :key="game.id"
          @click="updateFilter('game', modelValue.game === game.id ? '' : game.id)"
          class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 border"
          :class="modelValue.game === game.id
            ? 'bg-primary-500/15 text-primary-300 border-primary-500/40 shadow-sm shadow-primary-500/10'
            : 'bg-dark-800/50 text-dark-300 border-dark-600/30 hover:border-dark-500/50 hover:text-white'"
        >
          <span class="text-base">{{ game.icon }}</span>
          <span>{{ game.name }}</span>
        </button>
      </div>
    </div>

    <!-- Rank & Price Row -->
    <div class="grid sm:grid-cols-2 gap-5">
      <!-- Rank Filter -->
      <div>
        <label class="block text-sm font-medium text-dark-300 mb-2.5">段位要求</label>
        <select
          :value="modelValue.rank"
          @change="updateFilter('rank', $event.target.value)"
          class="w-full px-4 py-2.5 bg-dark-800 border border-dark-600/50 rounded-xl text-white text-sm
                 focus:outline-none focus:border-primary-500/50 transition-all duration-200 cursor-pointer"
        >
          <option value="">全部段位</option>
          <option v-for="rank in ranks" :key="rank" :value="rank">{{ rank }}</option>
        </select>
      </div>

      <!-- Price Sort -->
      <div>
        <label class="block text-sm font-medium text-dark-300 mb-2.5">价格排序</label>
        <select
          :value="modelValue.sort"
          @change="updateFilter('sort', $event.target.value)"
          class="w-full px-4 py-2.5 bg-dark-800 border border-dark-600/50 rounded-xl text-white text-sm
                 focus:outline-none focus:border-primary-500/50 transition-all duration-200 cursor-pointer"
        >
          <option value="default">默认排序</option>
          <option value="price-asc">价格从低到高</option>
          <option value="price-desc">价格从高到低</option>
          <option value="rating">评分最高</option>
          <option value="popular">最受欢迎</option>
        </select>
      </div>
    </div>

    <!-- Active Filters -->
    <div v-if="modelValue.game || modelValue.rank || modelValue.search" class="flex items-center gap-2 pt-2 border-t border-dark-700/30">
      <span class="text-xs text-dark-400">已选筛选:</span>
      <span
        v-if="modelValue.game"
        class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs"
      >
        {{ games.find(g => g.id === modelValue.game)?.name }}
        <button @click="updateFilter('game', '')" class="hover:text-white transition-colors">×</button>
      </span>
      <span
        v-if="modelValue.rank"
        class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs"
      >
        {{ modelValue.rank }}
        <button @click="updateFilter('rank', '')" class="hover:text-white transition-colors">×</button>
      </span>
      <button
        class="text-xs text-dark-400 hover:text-white transition-colors ml-auto"
        @click="emit('update:modelValue', { game: '', rank: '', search: '', sort: 'default' })"
      >
        清除全部
      </button>
    </div>
  </div>
</template>
