<script setup>
</script>

<template>
  <div class="pt-24 md:pt-28 pb-16">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Page Header -->
      <div class="text-center mb-16">
        <h1 class="text-3xl md:text-4xl font-black text-white mb-4">关于我们</h1>
        <p class="text-dark-400 text-lg max-w-lg mx-auto">
          巅峰租号——让每一位玩家都能体验顶级账号的乐趣
        </p>
      </div>

      <!-- Company Intro -->
      <div class="glass-strong p-8 md:p-10 mb-10">
        <h2 class="text-2xl font-bold text-white mb-4">公司简介</h2>
        <p class="text-dark-300 leading-relaxed mb-4">
          巅峰租号成立于2024年，是一家专注于游戏账号租赁服务的平台。我们致力于为广大游戏玩家提供
          安全、便捷、实惠的账号租赁体验，让每位玩家都能轻松体验到高端游戏账号的乐趣。
        </p>
        <p class="text-dark-300 leading-relaxed">
          平台覆盖英雄联盟、无畏契约、CS:GO、Dota2、绝地求生、Apex英雄、原神等热门游戏，
          拥有超过500个高品质账号资源，服务超过10,000名注册用户。
        </p>
      </div>

      <!-- Features -->
      <div class="grid sm:grid-cols-2 gap-6 mb-10">
        <div class="glass p-6 md:p-8">
          <div class="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-2xl mb-4">🛡️</div>
          <h3 class="text-white font-bold text-lg mb-2">安全保障</h3>
          <p class="text-dark-400 text-sm leading-relaxed">
            所有账号均经过实名认证和押金担保，租赁期间享受全程安全保障。如遇账号问题，平台承诺先行赔付。
          </p>
        </div>
        <div class="glass p-6 md:p-8">
          <div class="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-2xl mb-4">⚡</div>
          <h3 class="text-white font-bold text-lg mb-2">极速体验</h3>
          <p class="text-dark-400 text-sm leading-relaxed">
            下单后系统秒级响应，自动发送账号信息到您的手机和邮箱。无需等待，即租即玩。
          </p>
        </div>
        <div class="glass p-6 md:p-8">
          <div class="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl mb-4">💎</div>
          <h3 class="text-white font-bold text-lg mb-2">品质保证</h3>
          <p class="text-dark-400 text-sm leading-relaxed">
            每个账号都经过人工审核和筛选，确保信息真实准确。账号质量评分系统让您选择更放心。
          </p>
        </div>
        <div class="glass p-6 md:p-8">
          <div class="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-2xl mb-4">🎧</div>
          <h3 class="text-white font-bold text-lg mb-2">专属客服</h3>
          <p class="text-dark-400 text-sm leading-relaxed">
            提供7×24小时在线客服支持，无论您遇到什么问题，我们都会在第一时间为您解决。
          </p>
        </div>
      </div>

      <!-- Contact -->
      <div class="glass-strong p-8 md:p-10 mb-10">
        <h2 class="text-2xl font-bold text-white mb-6">联系我们</h2>
        <div class="grid sm:grid-cols-2 gap-6">
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
              📧
            </div>
            <div>
              <div class="text-white font-medium text-sm mb-1">电子邮箱</div>
              <div class="text-dark-400 text-sm">contact@dianfengrent.com</div>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
              📱
            </div>
            <div>
              <div class="text-white font-medium text-sm mb-1">客服电话</div>
              <div class="text-dark-400 text-sm">400-888-6666</div>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
              💬
            </div>
            <div>
              <div class="text-white font-medium text-sm mb-1">在线客服</div>
              <div class="text-dark-400 text-sm">工作日 9:00 - 21:00 / 周末 10:00 - 18:00</div>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
              📍
            </div>
            <div>
              <div class="text-white font-medium text-sm mb-1">公司地址</div>
              <div class="text-dark-400 text-sm">广东省深圳市南山区科技园路1号</div>
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ -->
      <div class="glass-strong p-8 md:p-10">
        <h2 class="text-2xl font-bold text-white mb-6">常见问题</h2>
        <div class="space-y-4">
          <details class="group">
            <summary class="flex items-center justify-between cursor-pointer py-3 text-white font-medium
                          group-open:text-primary-300 transition-colors">
              如何租用账号？
              <span class="text-dark-400 group-open:rotate-45 transition-transform text-lg">+</span>
            </summary>
            <p class="text-dark-400 text-sm leading-relaxed pb-3">
              选择心仪的账号 → 选择租用时长 → 确认下单支付 → 系统自动发送账号信息 → 开始游戏！
              整个过程不超过1分钟。
            </p>
          </details>
          <details class="group">
            <summary class="flex items-center justify-between cursor-pointer py-3 text-white font-medium
                          group-open:text-primary-300 transition-colors border-t border-dark-700/30">
              账号安全如何保障？
              <span class="text-dark-400 group-open:rotate-45 transition-transform text-lg">+</span>
            </summary>
            <p class="text-dark-400 text-sm leading-relaxed pb-3">
              所有账号均经过实名认证，出租方需缴纳押金。租赁期间如因账号问题导致无法使用，平台承诺全额退款并先行赔付。
            </p>
          </details>
          <details class="group">
            <summary class="flex items-center justify-between cursor-pointer py-3 text-white font-medium
                          group-open:text-primary-300 transition-colors border-t border-dark-700/30">
              租用期间可以做什么？
              <span class="text-dark-400 group-open:rotate-45 transition-transform text-lg">+</span>
            </summary>
            <p class="text-dark-400 text-sm leading-relaxed pb-3">
              您可以自由使用账号进行排位、匹配、娱乐等所有游戏模式。但请勿修改账号密码、绑定信息或进行违规操作。
            </p>
          </details>
          <details class="group">
            <summary class="flex items-center justify-between cursor-pointer py-3 text-white font-medium
                          group-open:text-primary-300 transition-colors border-t border-dark-700/30">
              如何联系客服？
              <span class="text-dark-400 group-open:rotate-45 transition-transform text-lg">+</span>
            </summary>
            <p class="text-dark-400 text-sm leading-relaxed pb-3">
              您可以通过在线客服、客服电话400-888-6666或发送邮件至contact@dianfengrent.com联系我们。
              我们提供7×24小时服务支持。
            </p>
          </details>
        </div>
      </div>
    </div>
  </div>
</template>
