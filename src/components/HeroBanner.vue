<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden bg-hero-pattern">
    <!-- Animated background particles -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" />
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" style="animation-delay: -1.5s" />
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary-600/5 to-accent-600/5 rounded-full blur-3xl" />
    </div>

    <!-- Grid pattern overlay -->
    <div class="absolute inset-0 opacity-[0.03]"
         style="background-image: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px); background-size: 60px 60px;" />

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Text Content -->
        <div class="animate-fade-in">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20
                      text-primary-300 text-sm mb-6">
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            超过 10,000+ 玩家信赖的平台
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
            <span class="text-white">专业游戏</span>
            <br />
            <span class="text-gradient">账号租赁平台</span>
          </h1>

          <p class="text-dark-300 text-lg leading-relaxed mb-8 max-w-lg">
            覆盖<span class="text-white font-semibold">英雄联盟</span>、<span class="text-white font-semibold">无畏契约</span>、<span class="text-white font-semibold">CS:GO</span>等热门游戏，
            安全可靠，极速上号，让您轻松体验高端账号的极致乐趣。
          </p>

          <div class="flex flex-col sm:flex-row gap-4">
            <RouterLink to="/accounts" class="btn-primary text-center text-lg !py-4 !px-8">
              立即租号
              <span class="ml-2">→</span>
            </RouterLink>
            <RouterLink to="/about" class="btn-outline text-center text-lg !py-4 !px-8">
              了解更多
            </RouterLink>
          </div>

          <!-- Stats -->
          <div class="flex flex-wrap gap-8 mt-10 pt-8 border-t border-white/5">
            <div>
              <div class="text-2xl font-black text-white">10,000+</div>
              <div class="text-sm text-dark-400">注册用户</div>
            </div>
            <div>
              <div class="text-2xl font-black text-white">50,000+</div>
              <div class="text-sm text-dark-400">成功租赁</div>
            </div>
            <div>
              <div class="text-2xl font-black text-white">99.9%</div>
              <div class="text-sm text-dark-400">账号安全率</div>
            </div>
          </div>
        </div>

        <!-- Hero Visual -->
        <div class="hidden lg:block relative animate-fade-in" style="animation-delay: 0.2s">
          <div class="relative">
            <!-- Floating cards -->
            <div class="glass-strong p-6 max-w-sm mx-auto animate-float">
              <div class="flex gap-4 mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-xl flex items-center justify-center">
                  <span class="text-3xl">⚔️</span>
                </div>
                <div>
                  <div class="text-white font-bold text-lg">电一王者号</div>
                  <div class="text-primary-400 text-sm font-medium">艾欧尼亚 · 王者</div>
                </div>
              </div>
              <div class="flex flex-wrap gap-2 mb-4">
                <span class="tag-blue">全皮肤</span>
                <span class="tag-purple">1256皮肤</span>
                <span class="tag-green">4.9分</span>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-2xl font-black text-white">¥88</span>
                  <span class="text-dark-400 text-sm">/天</span>
                </div>
                <button class="btn-primary text-sm !py-2 !px-4">立即租用</button>
              </div>
            </div>

            <!-- Decorative elements -->
            <div class="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl
                         opacity-20 blur-xl animate-glow" />
            <div class="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl
                         opacity-20 blur-xl animate-glow" style="animation-delay: -1s" />
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom gradient -->
    <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
  </section>
</template>
