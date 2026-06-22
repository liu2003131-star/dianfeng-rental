<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { to: '/', label: '首页' },
  { to: '/accounts', label: '账号列表' },
  { to: '/news', label: '电竞资讯' },
  { to: '/about', label: '关于我们' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 20
}

function closeMenu() {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled
      ? 'bg-dark-900/90 backdrop-blur-xl border-b border-dark-700/50 shadow-lg shadow-black/10'
      : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-3 group" @click="closeMenu">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center
                      text-white font-black text-lg shadow-lg shadow-primary-500/30
                      group-hover:shadow-accent-500/40 transition-all duration-300 transform group-hover:scale-110">
            巅
          </div>
          <div class="hidden sm:block">
            <div class="text-lg font-bold text-white leading-tight">巅峰租号</div>
            <div class="text-xs text-dark-400 leading-tight">专业游戏账号租赁平台</div>
          </div>
        </RouterLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
            :class="route.path === link.to
              ? 'text-white bg-white/10'
              : 'text-dark-300 hover:text-white hover:bg-white/5'"
          >
            {{ link.label }}
            <span
              v-if="route.path === link.to"
              class="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
            />
          </RouterLink>
        </nav>

        <!-- Desktop Actions -->
        <div class="hidden md:flex items-center gap-3">
          <button class="btn-ghost text-sm">
            登录
          </button>
          <button class="btn-primary text-sm !py-2 !px-5">
            立即注册
          </button>
        </div>

        <!-- Mobile Menu Toggle -->
        <button
          class="md:hidden p-2 text-dark-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          aria-label="Toggle menu"
        >
          <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-down">
      <div v-if="isMobileMenuOpen" class="md:hidden border-t border-dark-700/50 bg-dark-900/95 backdrop-blur-xl">
        <div class="px-4 py-4 space-y-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
            :class="route.path === link.to
              ? 'text-white bg-primary-500/10 border border-primary-500/20'
              : 'text-dark-300 hover:text-white hover:bg-white/5'"
            @click="closeMenu"
          >
            {{ link.label }}
          </RouterLink>
          <div class="flex gap-3 pt-3">
            <button class="flex-1 py-2.5 text-sm font-medium text-dark-300 hover:text-white border border-dark-600/50 rounded-xl
                           hover:bg-white/5 transition-all duration-200">
              登录
            </button>
            <button class="flex-1 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-accent-600
                           rounded-xl hover:from-primary-500 hover:to-accent-500 transition-all duration-200">
              立即注册
            </button>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>
