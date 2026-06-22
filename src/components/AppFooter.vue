<script setup>
import { RouterLink } from 'vue-router'

const footerLinks = {
  service: {
    title: '客户服务',
    links: [
      { label: '用户协议', to: '/about' },
      { label: '隐私政策', to: '/about' },
      { label: '租号须知', to: '/about' },
      { label: '常见问题', to: '/about' },
    ]
  },
  games: {
    title: '热门游戏',
    links: [
      { label: '英雄联盟', to: '/accounts?game=lol' },
      { label: '无畏契约', to: '/accounts?game=valorant' },
      { label: 'CS:GO', to: '/accounts?game=csgo' },
      { label: 'Dota 2', to: '/accounts?game=dota2' },
      { label: '绝地求生', to: '/accounts?game=pubg' },
      { label: '原神', to: '/accounts?game=genshin' },
    ]
  },
  about: {
    title: '关于我们',
    links: [
      { label: '公司介绍', to: '/about' },
      { label: '联系我们', to: '/about' },
      { label: '加入我们', to: '/about' },
    ]
  }
}
</script>

<template>
  <footer class="bg-dark-900 border-t border-dark-800/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center
                        text-white font-black text-lg">
              巅
            </div>
            <div>
              <div class="text-lg font-bold text-white">巅峰租号</div>
              <div class="text-xs text-dark-400">专业游戏账号租赁平台</div>
            </div>
          </div>
          <p class="text-dark-400 text-sm leading-relaxed mb-6 max-w-sm">
            巅峰租号致力于为广大玩家提供安全、便捷、实惠的游戏账号租赁服务。
            覆盖英雄联盟、无畏契约、CS:GO、Dota2等热门游戏，让您轻松体验高端账号的乐趣。
          </p>
          <div class="flex items-center gap-4">
            <a href="#" class="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400
                           hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
               aria-label="微博">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443z"/></svg>
            </a>
            <a href="#" class="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400
                           hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
               aria-label="微信">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.323.323 0 00.166-.045l1.735-1.029a.73.73 0 01.51-.119 8.5 8.5 0 003.213.654c4.8 0 8.691-3.288 8.691-7.342s-3.891-7.345-8.691-7.345z"/></svg>
            </a>
            <a href="#" class="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400
                           hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
               aria-label="B站">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.233 1.56 3.714v7.36c-.036 1.48-.556 2.718-1.56 3.714-1.004.996-2.263 1.52-3.773 1.574h-4.56l-.5 1.222c-.142.346-.1.598.13.757.23.158.596.07.905-.06l.037-.02c.564-.3 1.668-1.006 2.49-1.59l.304-.217h-5.04l-.43 1.245c-.11.31-.328.5-.654.5-.327 0-.544-.19-.654-.5l-.43-1.245H5.833c-1.51-.054-2.769-.578-3.773-1.574C1.056 16.053.536 14.815.5 13.334v-7.36c.036-1.48.556-2.718 1.56-3.714 1.004-.996 2.263-1.52 3.773-1.574h11.98zM5.94 8.047H4.704v5.85h1.236V8.047zm2.47 0H7.173v5.85H8.41V8.047zm2.47 0h-1.24v5.85h1.24V8.047zm3.82 1.237h-1.236v4.613h1.236V9.284zm2.47-1.237h-1.236v5.85h1.236V8.047z"/></svg>
            </a>
          </div>
        </div>

        <!-- Link Columns -->
        <div v-for="(col, key) in footerLinks" :key="key">
          <h4 class="text-white font-semibold mb-4">{{ col.title }}</h4>
          <ul class="space-y-2.5">
            <li v-for="link in col.links" :key="link.label">
              <RouterLink
                :to="link.to"
                class="text-dark-400 text-sm hover:text-white transition-colors duration-200"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom -->
      <div class="mt-12 pt-8 border-t border-dark-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-dark-500 text-sm">
          &copy; 2026 巅峰租号 DianFengRent.com 版权所有
        </p>
        <p class="text-dark-500 text-sm">
          ICP备案号：粤ICP备2026XXXXXXXX号-1
        </p>
      </div>
    </div>
  </footer>
</template>
